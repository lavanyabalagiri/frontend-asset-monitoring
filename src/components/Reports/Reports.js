import React, { useEffect, useState } from "react";
import "./Reports.css";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const API_URL = "https://nodeqa.seekright.com/anomaly/details";
const S3_URL = "https://tlviz.s3.ap-south-1.amazonaws.com/SeekRight/";

export default function ReportsModule() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previewEnabled, setPreviewEnabled] = useState(true);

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
    { key: "frame_test", label: "Anomaly Image  " },

  ];
const [selectedCols, setSelectedCols] = useState(
  ALL_COLUMNS.map((c) => c.key)
);

const downloadExcel = () => {
  if (!rows.length || selectedCols.length === 0) return;

  const today = new Date().toISOString().split("T")[0];
  const fileName = `anomaly_report_${today}.xlsx`;

  const exportData = rows.map((row) => {
    const obj = {};
    selectedCols.forEach((col) => {
      obj[ALL_COLUMNS.find((c) => c.key === col).label] =
        col === "image" ? row[col] || "" : row[col];
    });
    return obj;
  });

  const XLSX = require("xlsx");

  const ws = XLSX.utils.json_to_sheet(exportData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Report");

  XLSX.writeFile(wb, fileName);
};

const downloadPDF = () => {
  if (!rows.length || selectedCols.length === 0) return;

  const today = new Date().toISOString().split("T")[0];
  const fileName = `anomaly_report_${today}.pdf`;

  const doc = new jsPDF("l", "mm", "a4");

  const headers = selectedCols.map(
    (col) => ALL_COLUMNS.find((c) => c.key === col).label
  );

  const body = rows.map((row) =>
    selectedCols.map((col) =>
      col === "image" ? (row[col] ? row[col] : "") : row[col] ?? ""
    )
  );

  doc.text("Anomaly Report", 14, 12);

  autoTable(doc, {
    head: [headers],
    body: body,
    startY: 20,
    styles: { fontSize: 7 }
  });

  doc.save(fileName);
};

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
      <div className="download-buttons">
  <button onClick={downloadExcel}>Download Excel</button>
  <button onClick={downloadPDF}>Download PDF</button>
</div>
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
