import { useState, useEffect, useCallback } from 'react';

export const useDataFetcher = (filters, dataType) => {
  const [breakdownData, setBreakdownData] = useState([]);
  const [mapPoints, setMapPoints] = useState([]);
  const [loading, setLoading] = useState(false);

  const baseUrl =
    dataType === 'asset'
      ? 'https://nodeqa.seekright.com/master'
      : 'https://nodeqa.seekright.com/anomaly';

  const INDIA_BOUNDS = {
    latMin: 6,
    latMax: 38,
    lngMin: 68,
    lngMax: 98,
  };

  const S3_URL = 'https://tlviz.s3.ap-south-1.amazonaws.com/SeekRight/';

  const buildQuery = useCallback(() => {
    const params = new URLSearchParams();
    if (filters.fromDate) params.append('from_date', filters.fromDate);
    if (filters.toDate) params.append('to_date', filters.toDate);
    if (filters.asset) params.append('asset_id', filters.asset);
    if (filters.chainageFrom) params.append('chainage_from', filters.chainageFrom);
    if (filters.chainageTo) params.append('chainage_to', filters.chainageTo);
    return params.toString();
  }, [filters]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const query = buildQuery();
        const summaryUrl = `${baseUrl}/summary${query ? '?' + query : ''}`;
        const detailsUrl = `${baseUrl}/details${query ? '?' + query : ''}`;

        const [summaryRes, detailsRes] = await Promise.all([
          fetch(summaryUrl),
          fetch(detailsUrl),
        ]);

        const summaryData = await summaryRes.json();
        const detailsData = await detailsRes.json();

        // ----- Breakdown -----
        const records = summaryData?.responseData?.[0]?.records || [];
        const formattedBreakdown = records.map((record) => ({
          title: record.asset_type_name?.replace(/_/g, ' '),
          items: record.assets.map((asset) => ({
            name: asset.asset_name?.replaceAll('_', ' '),
            done: asset.value || null,
            total: asset.asset_count || null,
          })),
        }));

        // ----- Map Points -----
        const rawPoints = detailsData?.responseData?.[0]?.records || [];

        const points = rawPoints
          .map((r) => {
            let lat = parseFloat(r.latitude);
            let lng = parseFloat(r.longitude);

            if (isNaN(lat) || isNaN(lng)) return null;

            if (lat > 90 || lat < -90) {
              const temp = lat;
              lat = lng;
              lng = temp;
            }

            if (
              lat < INDIA_BOUNDS.latMin ||
              lat > INDIA_BOUNDS.latMax ||
              lng < INDIA_BOUNDS.lngMin ||
              lng > INDIA_BOUNDS.lngMax
            ) {
              return null;
            }

            // Determine image URL
            let imageUrl = '';
            if (r.frame_test) imageUrl = S3_URL + r.frame_test;
            else if (r.image_path) imageUrl = S3_URL + r.image_path;

            return {
              lat,
              lng,
              asset: r.asset_name?.replaceAll('_', ' ') || 'N/A',
              id: r.anomaly_id || r.asset_id || r.row_id,
              status: r.status,
              category_id: r.category_id,
              chainage: r.chainage,
              lhs_rhs: r.lhs_rhs,
              remark: r.remark,
              // algorithm: r.algorithm,
              video_date: r.video_date,
              direction: r.direction,
              master_id: r.master_id,
              video_url: r.video_url,
              frame_master: r.frame_master,
              frame_test: r.frame_test,
              road: r.road,
              size: r.size,
              comment: r.comment,
              type_class: r.type_class,
              equipment_id: r.equipment_id,
              complete_image_name: r.complete_image_name,
              image_url: imageUrl, // for tooltip
            };
          })
          .filter(Boolean);

        if (!points.length) {
          console.warn(`⚠️ No valid map points found for ${dataType}`);
        }

        setBreakdownData(formattedBreakdown);
        setMapPoints(points);
      } catch (error) {
        console.error('Error fetching data:', error);
        setBreakdownData([]);
        setMapPoints([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [buildQuery, dataType]);

  return { breakdownData, mapPoints, loading };
};
