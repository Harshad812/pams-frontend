import { type FC } from 'react';
import { Button } from '../Button';

interface IPaginationProps {
  page: number;
  handlePage: (value: number) => void;
  totalPage: number;
}

export const Pagination: FC<IPaginationProps> = ({
  page,
  totalPage,
  handlePage,
}) => {
  const handleNext = () => {
    handlePage(page + 1);
  };

  const handlePrevious = () => {
    handlePage(page - 1);
  };

  return (
    <div className="flex justify-center items-center gap-2 mt-4">
      <Button
        onClick={handlePrevious}
        disabled={page === 1}
        variant="outline"
        className="px-3"
      >
        Prev
      </Button>

      <div className="flex gap-1">
        {(() => {
          let pages = [];
          if (totalPage <= 5) {
            pages = Array.from({ length: totalPage }, (_, i) => i + 1);
          } else {
            let start = page - 2;
            let end = page + 2;
            if (start < 1) {
              start = 1;
              end = 5;
            } else if (end > totalPage) {
              end = totalPage;
              start = totalPage - 4;
            }
            pages = Array.from(
              { length: end - start + 1 },
              (_, i) => start + i,
            );
          }

          return pages.map((pageNumber) => (
            <Button
              key={pageNumber}
              onClick={() => handlePage(pageNumber)}
              variant={page === pageNumber ? 'primary' : 'ghost'}
              className="w-10 h-10 p-0 flex items-center justify-center"
            >
              {pageNumber}
            </Button>
          ));
        })()}
      </div>

      <Button
        onClick={handleNext}
        disabled={page === totalPage}
        variant="outline"
        className="px-3"
      >
        Next
      </Button>
    </div>
  );
};
