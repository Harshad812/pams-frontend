import { useMemo } from 'react';

export const usePagination = ({
  totalRecord,
  perPageRecord = 10,
  setPage,
  page,
}: {
  totalRecord: number;
  perPageRecord: number;
  setPage: (page: number) => void;
  page: number;
}) => {
  const totalPage = useMemo(
    () => Math.ceil(totalRecord / perPageRecord),
    [perPageRecord, totalRecord],
  );

  const handlePage = (value: number) => {
    if (value < 1 || value > totalPage) return;
    setPage(value);
  };

  return {
    page,
    totalPage,
    handlePage,
  };
};
