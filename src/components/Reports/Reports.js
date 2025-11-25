import React, { useEffect, useState } from "react";
import "./Reports.css";

const API_URL = "https://nodeqa.seekright.com/anomaly/details";
const S3_URL = "https://tlviz.s3.ap-south-1.amazonaws.com/SeekRight/";

export default function ReportsModule() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previewEnabled, setPreviewEnabled] = useState(false);
  const [selectedCols, setSelectedCols] = useState([]);

  const ALL_COLUMNS = [
    { key: "anomaly_id", label: "Anomaly ID" },
    { key: "asset_id", label: "Asset ID" },
    { key: "status", label: "Status" },
    { key: "category_id", label: "Category" },
    { key: "chainage", label: "Chainage" },
    { key: "lhs_rhs", label: "LHS/RHS" },
    { key: "remark", label: "Remark" },
    { key: "video_date", label: "Video Date" },
    { key: "latitude", label: "Latitude" },
    { key: "longitude", label: "Longitude" },
    { key: "asset_name", label: "Asset Name" },
    { key: "direction", label: "Direction" },
    { key: "image", label: "Image" }
  ];

  // Select all toggle
  const toggleSelectAll = () => {
    if (selectedCols.length === ALL_COLUMNS.length) {
      setSelectedCols([]); // unselect all
    } else {
      setSelectedCols(ALL_COLUMNS.map((c) => c.key)); // select all
    }
  };

  // Toggle single column
  const toggleCol = (key) => {
    setSelectedCols((prev) =>
      prev.includes(key)
        ? prev.filter((x) => x !== key)
        : [...prev, key]
    );
  };

  // Fetch only once
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(API_URL);
        const json = await res.json();

        const raw = json?.responseData?.[0]?.records || [];

        const formatted = raw.map((r) => ({
          ...r,
          latitude: parseFloat(r.latitude),
          longitude: parseFloat(r.longitude),
          image:
            r.frame_test
              ? S3_URL + r.frame_test
              : r.image_path
              ? S3_URL + r.image_path
              : null,
        }));

        if (mounted) setRows(formatted);
      } catch (e) {
        console.log("Fetch error", e);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, []);

  const visibleRows = previewEnabled ? rows.slice(0, 20) : [];

  return (
    <div className="report-container">
      <h2 className="report-title">Report Module</h2>

      {/* Preview Toggle */}
      <div className="preview-toggle">
        <label>
          <input
            type="checkbox"
            checked={previewEnabled}
            onChange={(e) => setPreviewEnabled(e.target.checked)}
          />
          Enable Preview
        </label>
      </div>

      {/* Column Selection */}
      <div className="column-select-box">
        <div className="select-all-row">
          <label>
            <input
              type="checkbox"
              checked={selectedCols.length === ALL_COLUMNS.length}
              onChange={toggleSelectAll}
            />
            <strong>Select All</strong>
          </label>
        </div>

        <div className="col-grid">
          {ALL_COLUMNS.map((c) => (
            <label key={c.key} className="col-item">
              <input
                type="checkbox"
                checked={selectedCols.includes(c.key)}
                onChange={() => toggleCol(c.key)}
              />
              {c.label}
            </label>
          ))}
        </div>
      </div>

      {/* Preview */}
      {previewEnabled && (
        <div className="preview-box">
          {loading ? (
            <div className="loading">Loading...</div>
          ) : (
            <>
            <div className="table-scroll-area">

              <table className="report-table">
                <thead>
                  <tr>
                    {selectedCols.map((col) => (
                      <th key={col}>
                        {ALL_COLUMNS.find((x) => x.key === col)?.label}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {visibleRows.map((row, idx) => (
                    <tr key={idx}>
                      {selectedCols.map((col) => (
                        <td key={col}>
                          {col === "image" && row[col] ? (
                            <img src={row[col]} className="thumb" alt="" />
                          ) : (
                            String(row[col] ?? "-")
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>

              <div className="count-footer">
                Showing {visibleRows.length} of {rows.length} records
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
