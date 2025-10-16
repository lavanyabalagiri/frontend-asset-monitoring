import { useState, useEffect, useCallback } from 'react';

export const useAnomalyData = (filters) => {
  const [breakdownData, setBreakdownData] = useState([]);
  const [mapPoints, setMapPoints] = useState([]);
  const [loading, setLoading] = useState(false);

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
        const summaryUrl = `https://nodeqa.seekright.com/anomaly/summary${query ? '?' + query : ''}`;
        const detailsUrl = `https://nodeqa.seekright.com/anomaly/details${query ? '?' + query : ''}`;

        const [summaryRes, detailsRes] = await Promise.all([
          fetch(summaryUrl),
          fetch(detailsUrl),
        ]);

        const summaryData = await summaryRes.json();  
        const detailsData = await detailsRes.json();

        const records = summaryData?.responseData?.[0]?.records || [];

        const formattedBreakdown = records.map((record) => ({
          title: record.asset_type_name.replace(/_/g, ' '),
          items: record.assets.map((asset) => {
            let done = asset.value || null;
            let total = asset.asset_count || null;
            if (done === 0) done = null;
            if (total === 0) total = null;
            return { name: asset.asset_name.replaceAll('_', ' '), done, total };
          }),
        }));

        const points = detailsData?.responseData?.[0]?.records?.map((r) => ({
          lat: parseFloat(r.latitude),
          lng: parseFloat(r.longitude),
          asset: r.asset_name.replaceAll('_', ' '),
          anomaly_id: r.anomaly_id,
        })) || [];

        setBreakdownData(formattedBreakdown);
        setMapPoints(points);

      } catch (error) {
        console.error('Error fetching anomaly data:', error);
        setBreakdownData([]);
        setMapPoints([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [buildQuery]);

  return { breakdownData, mapPoints, loading };
};
