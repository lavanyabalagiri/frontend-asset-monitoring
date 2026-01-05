import React, { useEffect, useState } from "react";
import "./Reports.css";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

const API_URL = "https://nodeqa.seekright.com/anomaly/details";
const S3_URL = "https://tlviz.s3.ap-south-1.amazonaws.com/SeekRight/";

export default function ReportsModule() {
  const [rows, setRows] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [previewEnabled, setPreviewEnabled] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const PAGE_SIZE = 20;

  const ALL_COLUMNS = [
    { key: "anomaly_id", label: "Anomaly ID" },
    { key: "master_id", label: "Master ID" },
    { key: "asset_name", label: "Asset Name" },
    { key: "status", label: "Status" },
    { key: "chainage", label: "Chainage" },
    { key: "lhs_rhs", label: "LHS/RHS" },
    { key: "remark", label: "Remark" },
    { key: "latitude", label: "Latitude" },
    { key: "longitude", label: "Longitude" },
    { key: "direction", label: "Direction" },
    { key: "category_id", label: "Category" },
    { key: "image", label: "Image" },
    { key: "video_date", label: "Video Date" },
    { key: "road", label: "Road" },
    { key: "algorithm", label: "Algorithm" },
    { key: "frame_test", label: "Anomaly Image" },
  ];

  const [selectedCols, setSelectedCols] = useState(
    ALL_COLUMNS.map((c) => c.key)
  );

  // Helper to get token headers
  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  };

  // Fetch preview data
  useEffect(() => {
    if (!previewEnabled) return;

    const fetchData = async () => {
      setLoading(true);

      try {
        const params = new URLSearchParams({
          limit: PAGE_SIZE,
          offset: page * PAGE_SIZE,
        });

        const res = await fetch(`${API_URL}?${params.toString()}`, {
          headers: getAuthHeaders(),
        });

        if (!res.ok) throw new Error("Failed to fetch preview data");

        const json = await res.json();

        const raw = json?.responseData?.[0]?.records || [];
        const total = json?.responseData?.[0]?.total_records || raw.length;

        const formatted = raw.map((r) => ({
          ...r,
          latitude: parseFloat(r.latitude),
          longitude: parseFloat(r.longitude),
          image: r.frame_test
            ? S3_URL + r.frame_test
            : r.image_path
            ? S3_URL + r.image_path
            : null,
        }));

        setRows(formatted);
        setTotalRecords(total);
      } catch (err) {
        console.log("Preview fetch error:", err);
      }

      setLoading(false);
    };

    fetchData();
  }, [page, previewEnabled]);

  // Fetch full data for download (Excel / PDF)
  const fetchFullDataForDownload = async () => {
    try {
      const res = await fetch(API_URL, {
        headers: getAuthHeaders(),
      });

      if (!res.ok) throw new Error("Failed to fetch full data for download");

      const json = await res.json();
      return json?.responseData?.[0]?.records || [];
    } catch (err) {
      console.error("Download fetch error:", err);
      return [];
    }
  };

  const downloadExcel = async () => {
    setDownloading(true);

    const fullData = await fetchFullDataForDownload();

    const data = fullData.map((row) => {
      const obj = {};
      selectedCols.forEach((col) => {
        const label = ALL_COLUMNS.find((c) => c.key === col).label;
        obj[label] = col === "image" ? row[col] || "" : row[col];
      });
      return obj;
    });

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");

    const today = new Date().toISOString().split("T")[0];
    XLSX.writeFile(wb, `anomaly_report_${today}.xlsx`);

    setDownloading(false);
  };

  const downloadPDF = async () => {
    setDownloading(true);

    const fullData = await fetchFullDataForDownload();

    const doc = new jsPDF("l", "mm", "a4");

    const headers = selectedCols.map(
      (col) => ALL_COLUMNS.find((c) => c.key === col).label
    );

    const body = fullData.map((row) =>
      selectedCols.map((col) =>
        col === "image" ? (row[col] ? row[col] : "") : row[col] ?? ""
      )
    );

    doc.text("Anomaly Report", 14, 12);

    autoTable(doc, {
      head: [headers],
      body,
      startY: 20,
      styles: { fontSize: 7 },
    });

    const today = new Date().toISOString().split("T")[0];
    doc.save(`anomaly_report_${today}.pdf`);

    setDownloading(false);
  };

  const toggleSelectAll = () => {
    if (selectedCols.length === ALL_COLUMNS.length)
      setSelectedCols([]);
    else setSelectedCols(ALL_COLUMNS.map((c) => c.key));
  };

  const toggleCol = (key) => {
    setSelectedCols((prev) =>
      prev.includes(key)
        ? prev.filter((x) => x !== key)
        : [...prev, key]
    );
  };

  return (
    <div className="report-container">
      <div className="report-header">
        <h2 className="report-title">Report Module</h2>

        <div className="download-buttons">
          <button onClick={downloadExcel} disabled={downloading}>
            {downloading ? "Preparing..." : "Download Excel"}
          </button>

          <button onClick={downloadPDF} disabled={downloading}>
            {downloading ? "Preparing..." : "Download PDF"}
          </button>
        </div>
      </div>

      <div className="preview-toggle">
        <label>
          <input
            type="checkbox"
            checked={previewEnabled}
            onChange={() => setPreviewEnabled(!previewEnabled)}
          />
          Enable Preview
        </label>
      </div>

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
                          {ALL_COLUMNS.find((x) => x.key === col).label}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {rows.map((row, idx) => (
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
                Showing {rows.length} of {totalRecords} records
              </div>

              <div className="pagination-controls">
                <button
                  disabled={page === 0}
                  onClick={() => setPage(page - 1)}
                  style={{ marginRight: "5px" }}
                >
                  Prev
                </button>

                <span className="pagination-span">
                  Page {page + 1} / {Math.ceil(totalRecords / PAGE_SIZE)}
                </span>

                <button
                  disabled={(page + 1) * PAGE_SIZE >= totalRecords}
                  onClick={() => setPage(page + 1)}
                  style={{ marginLeft: "5px" }}
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
