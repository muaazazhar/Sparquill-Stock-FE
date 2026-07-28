import { Box, Skeleton, Stack } from "@mui/material";

const PageSkeleton = ({ cards = 4, rows = 5 }) => {
  return (
    <Box>
      <Skeleton variant="text" width={220} height={42} sx={{ mb: 2 }} />
      <Stack direction="row" flexWrap="wrap" gap={2} sx={{ mb: 3 }}>
        {Array.from({ length: cards }).map((_, index) => (
          <Skeleton
            key={index}
            variant="rounded"
            height={120}
            sx={{ flex: "1 1 200px", minWidth: 180 }}
          />
        ))}
      </Stack>
      {Array.from({ length: rows }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={44} sx={{ mb: 1.2 }} />
      ))}
    </Box>
  );
};

export default PageSkeleton;
