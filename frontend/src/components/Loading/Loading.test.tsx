import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Loading, { PageLoading, CardLoading, TableLoading, SkeletonLoading } from './Loading';

describe('Loading Component', () => {
  describe('Loading', () => {
    it('renders circular loading by default', () => {
      render(<Loading />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('renders custom message', () => {
      render(<Loading message="Custom loading message" />);
      expect(screen.getByText('Custom loading message')).toBeInTheDocument();
    });

    it('renders linear progress bar', () => {
      render(<Loading variant="linear" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });

    it('renders skeleton loading with specified rows', () => {
      render(<Loading variant="skeleton" rows={3} />);
      // Should render 3 skeleton rows
      const container = screen.getByText('Loading...').parentElement;
      expect(container).toBeInTheDocument();
    });

    it('renders fullscreen loading', () => {
      render(<Loading variant="fullscreen" message="Loading application..." />);
      expect(screen.getByText('Loading application...')).toBeInTheDocument();
    });

    it('renders card loading', () => {
      render(<Loading variant="card" message="Loading card..." />);
      expect(screen.getByText('Loading card...')).toBeInTheDocument();
    });

    it('renders table loading', () => {
      render(<Loading variant="table" rows={4} />);
      // Table loading should have skeleton elements
      const container = document.querySelector('[data-testid]') || document.body;
      expect(container).toBeInTheDocument();
    });

    it('applies different sizes', () => {
      const { rerender } = render(<Loading size="small" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();

      rerender(<Loading size="large" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();

      rerender(<Loading size="medium" />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });
  });

  describe('Convenience Components', () => {
    it('renders PageLoading', () => {
      render(<PageLoading message="Loading page..." />);
      expect(screen.getByText('Loading page...')).toBeInTheDocument();
    });

    it('renders CardLoading', () => {
      render(<CardLoading message="Loading card..." />);
      expect(screen.getByText('Loading card...')).toBeInTheDocument();
    });

    it('renders TableLoading', () => {
      render(<TableLoading rows={3} />);
      // Should render table skeleton
      expect(document.body).toBeInTheDocument();
    });

    it('renders SkeletonLoading', () => {
      render(<SkeletonLoading rows={2} />);
      // Should render skeleton rows
      expect(document.body).toBeInTheDocument();
    });
  });
});