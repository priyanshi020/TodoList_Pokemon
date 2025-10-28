"use client";

import React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

export default function PaginationMui({ page, setPage, totalPages }) {
  const handleChange = (event, value) => {
    setPage(value);
  };

  return (
    <Stack spacing={2} className="mt-4 items-center">
      <Pagination
        count={totalPages || 1}
        page={page}
        onChange={handleChange}
        color="primary"
        shape="rounded"
        variant="outlined"
        showFirstButton
        showLastButton
      />
    </Stack>
  );
}
