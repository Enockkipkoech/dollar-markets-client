import React from "react";
import { Stack, Skeleton, Box } from "@mui/material";

interface TransactionsSkeletonProps {
  numberOfSkeletons: number;
  variant: "largeCard" | "table";
}
const SkeletonLoader = ({
  numberOfSkeletons,
  variant,
}: TransactionsSkeletonProps) => {
  const renderSkeletons = () => {
    const skeletons: JSX.Element[] = []; // Specify the type of the 'skeletons' array as an array of JSX elements
    for (let i = 0; i < numberOfSkeletons; i++) {
      skeletons.push(<Skeleton key={i} variant="rectangular" height={20} />);
    }
    return skeletons;
  };

  return (
    <Stack spacing={1}>
      {variant === "largeCard" ? (
        <Box>
          <Skeleton variant="rounded" height={100} sx={{ marginY: 3, width: "98%"}} />
        </Box>
      ) : (
        renderSkeletons()
      )}
    </Stack>
  );
};

export default SkeletonLoader;
