import React from 'react';
import {
  Box,
  CircularProgress,
  LinearProgress,
  Skeleton,
  Typography,
  Card,
  CardContent,
  Grid,
} from '@mui/material';

export interface LoadingProps {
  variant?: 'circular' | 'linear' | 'skeleton' | 'fullscreen' | 'card' | 'table';
  size?: 'small' | 'medium' | 'large';
  message?: string;
  rows?: number; // For skeleton variant
  height?: number | string;
  overlay?: boolean; // Show loading overlay
}

const Loading: React.FC<LoadingProps> = ({
  variant = 'circular',
  size = 'medium',
  message = 'Loading...',
  rows = 5,
  height = 400,
  overlay = false,
}) => {
  const getSize = () => {
    switch (size) {
      case 'small':
        return 24;
      case 'large':
        return 60;
      case 'medium':
      default:
        return 40;
    }
  };

  const renderCircular = () => (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: height,
        gap: 2,
      }}
    >
      <CircularProgress size={getSize()} />
      {message && (
        <Typography variant="body2" color="text.secondary">
          {message}
        </Typography>
      )}
    </Box>
  );

  const renderLinear = () => (
    <Box sx={{ width: '100%', mt: 2, mb: 2 }}>
      {message && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {message}
        </Typography>
      )}
      <LinearProgress />
    </Box>
  );

  const renderSkeleton = () => (
    <Box sx={{ width: '100%' }}>
      {message && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {message}
        </Typography>
      )}
      {Array.from({ length: rows }).map((_, index) => (
        <Skeleton
          key={index}
          variant="rounded"
          height={40}
          sx={{ mb: 1 }}
          animation="wave"
        />
      ))}
    </Box>
  );

  const renderFullscreen = () => (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: overlay ? 'rgba(255, 255, 255, 0.9)' : 'background.default',
        zIndex: 9999,
        gap: 2,
      }}
    >
      <CircularProgress size={getSize()} />
      {message && (
        <Typography variant="h6" color="text.secondary">
          {message}
        </Typography>
      )}
    </Box>
  );

  const renderCard = () => (
    <Card sx={{ minHeight: height }}>
      <CardContent>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 200,
            gap: 2,
          }}
        >
          <CircularProgress size={getSize()} />
          {message && (
            <Typography variant="body2" color="text.secondary">
              {message}
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );

  const renderTable = () => (
    <Box sx={{ width: '100%' }}>
      {/* Table header skeleton */}
      <Box sx={{ display: 'flex', gap: 2, mb: 2, p: 2 }}>
        <Skeleton variant="text" width="20%" height={32} />
        <Skeleton variant="text" width="30%" height={32} />
        <Skeleton variant="text" width="25%" height={32} />
        <Skeleton variant="text" width="25%" height={32} />
      </Box>
      
      {/* Table rows skeleton */}
      {Array.from({ length: rows }).map((_, index) => (
        <Box key={index} sx={{ display: 'flex', gap: 2, mb: 1, p: 2 }}>
          <Skeleton variant="circular" width={32} height={32} />
          <Skeleton variant="text" width="30%" height={32} />
          <Skeleton variant="text" width="25%" height={32} />
          <Skeleton variant="text" width="25%" height={32} />
          <Skeleton variant="text" width="15%" height={32} />
        </Box>
      ))}
    </Box>
  );

  switch (variant) {
    case 'linear':
      return renderLinear();
    case 'skeleton':
      return renderSkeleton();
    case 'fullscreen':
      return renderFullscreen();
    case 'card':
      return renderCard();
    case 'table':
      return renderTable();
    case 'circular':
    default:
      return renderCircular();
  }
};

export default Loading;

// Convenience components for common use cases
export const PageLoading: React.FC<{ message?: string }> = ({ message }) => (
  <Loading variant="circular" size="large" message={message} height="60vh" />
);

export const CardLoading: React.FC<{ message?: string }> = ({ message }) => (
  <Loading variant="card" message={message} />
);

export const TableLoading: React.FC<{ rows?: number }> = ({ rows }) => (
  <Loading variant="table" rows={rows} />
);

export const SkeletonLoading: React.FC<{ rows?: number }> = ({ rows }) => (
  <Loading variant="skeleton" rows={rows} />
);

export const LinearLoading: React.FC<{ message?: string }> = ({ message }) => (
  <Loading variant="linear" message={message} />
);

export const FullscreenLoading: React.FC<{ message?: string }> = ({ message }) => (
  <Loading variant="fullscreen" message={message} />
);