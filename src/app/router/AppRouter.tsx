import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { RootLayout } from '../layouts/RootLayout';
import { LoadingState } from '../../shared/components/AsyncStates';

const DestinationsPage = lazy(
    () => import('../../features/destinations/pages/DestinationsPage')
);
const DestinationDetailPage = lazy(
    () => import('../../features/destinations/pages/DestinationDetailPage')
);
const TripsPage = lazy(
    () => import('../../features/trips/pages/TripsPage')
);
const TripDetailPage = lazy(
    () => import('../../features/trips/pages/TripDetailPage')
);
const SavedPage = lazy(
    () => import('../../features/saved/pages/SavedPage')
);

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<RootLayout />}>
                    <Route
                        path="/"
                        element={
                            <Suspense fallback={<LoadingState />}>
                                <DestinationsPage />
                            </Suspense>
                        }
                    />
                    <Route
                        path="/destinations/:code"
                        element={
                            <Suspense fallback={<LoadingState />}>
                                <DestinationDetailPage />
                            </Suspense>
                        }
                    />
                    <Route
                        path="/trips"
                        element={
                            <Suspense fallback={<LoadingState />}>
                                <TripsPage />
                            </Suspense>
                        }
                    />
                    <Route
                        path="/trips/:tripId"
                        element={
                            <Suspense fallback={<LoadingState />}>
                                <TripDetailPage />
                            </Suspense>
                        }
                    />
                    <Route
                        path="/saved"
                        element={
                            <Suspense fallback={<LoadingState />}>
                                <SavedPage />
                            </Suspense>
                        }
                    />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}