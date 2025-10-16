// src/components/DateRangePicker/DateRangePicker.js
import React, { useState, forwardRef, memo } from 'react';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './DateRangePicker.css';
import { format } from 'date-fns';

const CustomInput = forwardRef(({ value, onClick, placeholder }, ref) => {
  // value is provided by react-datepicker (we also set value prop)
  const display = value && value.trim() ? value : (placeholder || 'Date');
  return (
    <button
      className="date-range-picker-input"
      onClick={onClick}
      ref={ref}
      type="button"
    >
      {display}
    </button>
  );
});

function DateRangePicker({ onDateChange }) {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const handleChange = (dates) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
    onDateChange({ from: start, to: end });
  };

  // formatted display for react-datepicker value prop
  const displayValue =
    startDate && endDate
      ? `${format(startDate, 'yyyy-MM-dd')} → ${format(endDate, 'yyyy-MM-dd')}`
      : '';

  return (
    <ReactDatePicker
      selected={startDate}
      onChange={handleChange}
      startDate={startDate}
      endDate={endDate}
      selectsRange
      dateFormat="yyyy-MM-dd"
      customInput={<CustomInput placeholder="Date" />}
      value={displayValue}
      isClearable
      popperPlacement="bottom-start"
      calendarClassName="custom-calendar"
      showPopperArrow={false}
    />
  );
}

export default memo(DateRangePicker);
