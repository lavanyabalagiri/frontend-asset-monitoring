import { useState, useEffect, useCallback } from 'react';

export const useDataFetcher = (filters, dataType) => {
  const [breakdownData, setBreakdownData] = useState([]);
  const [mapPoints, setMapPoints] = useState([]);
  const [loading, setLoading] = useState(false);

  // Choose API base URL depending on active tab
  const baseUrl =
    dataType === 'asset'
      ? 'https://nodeqa.seekright.com/master'
      : 'https://nodeqa.seekright.com/anomaly';

  // Typical India coordinate range — used to filter invalid data
  const INDIA_BOUNDS = {
    latMin: 6,
    latMax: 38,
    lngMin: 68,
    lngMax: 98,
  };

  // Build filter query params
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
          items: record.assets.map((asset) => {
            let done = asset.value || null;
            let total = asset.asset_count || null;
            if (done === 0) done = null;
            if (total === 0) total = null;
            return {
              name: asset.asset_name.replaceAll('_', ' '),
              done,
              total,
            };
          }),
        }));

        // ----- Map Points -----
        const rawPoints = detailsData?.responseData?.[0]?.records || [];

        const points = rawPoints
          .map((r) => {
            let lat = parseFloat(r.latitude);
            let lng = parseFloat(r.longitude);

            if (isNaN(lat) || isNaN(lng)) return null;

            // Auto-swap if they seem reversed (lng looks like a latitude)
            if (lat > 90 || lat < -90) {
              const temp = lat;
              lat = lng;
              lng = temp;
            }

            // Skip out-of-bound coordinates (ex: Egypt)
            if (
              lat < INDIA_BOUNDS.latMin ||
              lat > INDIA_BOUNDS.latMax ||
              lng < INDIA_BOUNDS.lngMin ||
              lng > INDIA_BOUNDS.lngMax
            ) {
              return null;
            }

            return {
              lat,
              lng,
              asset: r.asset_name?.replaceAll('_', ' '),
              id: r.anomaly_id || r.asset_id,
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
