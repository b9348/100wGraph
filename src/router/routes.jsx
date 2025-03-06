// src/router/routes.jsx
import Login from "../views/admin/Login";
import Layout from "../components/Layout";
import { lazy, Suspense } from "react";
import { Spin } from "antd";
import { Navigate } from "react-router-dom"; // 从 react-router-dom 导入 Navigate
import RouteGuard from "../components/RouteGuard";
import { isAuthenticated } from '../services/authService';

const Homepage = lazy(() => import('../views/admin/Homepage'));
const GaseousPhaseBar = lazy(() => import('../views/admin/GaseousPhaseBar'));
const GaseousPhaseLine = lazy(() => import('../views/admin/GaseousPhaseLine'));
const GaseousPhaseTable = lazy(() => import('../views/admin/GaseousPhaseTable'));
const LiquidPhaseBar = lazy(() => import('../views/admin/LiquidPhaseBar'));
const LiquidPhaseBarLine = lazy(() => import('../views/admin/LiquidPhaseBarLine'));
const LiquidPhaseBarTable = lazy(() => import('../views/admin/LiquidPhaseBarTable'));
const ComboPhaseBar = lazy(() => import('../views/admin/ComboPhaseBar'));
const ComboPhaseLine = lazy(() => import('../views/admin/ComboPhaseLine'));
const ComboPhaseTable = lazy(() => import('../views/admin/ComboPhaseTable')); 

const routes = [
  {
    path: '/',
    index: true,
    element: isAuthenticated() ? <Navigate to="/m/homepage" replace /> : <Login />
  },
  {
    path: '/m',
    element: isAuthenticated() ? <Layout /> : <Navigate to="/" replace />,
    children: [
      {
        index: true,
        path: 'homepage',
        element: (
          <RouteGuard>
            <Suspense fallback={<Spin size="large" />}>
              <Homepage />
            </Suspense>
          </RouteGuard>
        )
      }, 
      {
        path: 'gaseousPhase/Bar',
        element: (
          <RouteGuard>
            <Suspense fallback={<Spin size="large" />}>
              <GaseousPhaseBar />
            </Suspense>
          </RouteGuard>
        )
      },
      {
        path: 'gaseousPhase/Line',
        element: (
          <RouteGuard>
            <Suspense fallback={<Spin size="large" />}>
              <GaseousPhaseLine />
            </Suspense>
          </RouteGuard>
        )
      },
      {
        path: 'gaseousPhase/table',
        element: (
          <RouteGuard>
            <Suspense fallback={<Spin size="large" />}>
              <GaseousPhaseTable />
            </Suspense>
          </RouteGuard>
        )
      }, 
      {
        path: 'liquidPhase/Bar',
        element: (
          <RouteGuard>
            <Suspense fallback={<Spin size="large" />}>
              <LiquidPhaseBar />
            </Suspense>
          </RouteGuard>
        )
      },
      {
        path: 'liquidPhase/Line',
        element: (
          <RouteGuard>
            <Suspense fallback={<Spin size="large" />}>
              <LiquidPhaseBarLine />
            </Suspense>
          </RouteGuard>
        )
      },
      {
        path: 'liquidPhase/table',
        element: (
          <RouteGuard>
            <Suspense fallback={<Spin size="large" />}>
              <LiquidPhaseBarTable />
            </Suspense>
          </RouteGuard>
        )
      }, 
      {
        path: 'comboPhase/Bar',
        element: (
          <RouteGuard>
            <Suspense fallback={<Spin size="large" />}>
              <ComboPhaseBar />
            </Suspense>
          </RouteGuard>
        )
      },
      {
        path: 'comboPhase/Line',
        element: (
          <RouteGuard>
            <Suspense fallback={<Spin size="large" />}>
              <ComboPhaseLine />
            </Suspense>
          </RouteGuard>
        )
      },
      {
        path: 'comboPhase/table',
        element: (
          <RouteGuard>
            <Suspense fallback={<Spin size="large" />}>
              <ComboPhaseTable />
            </Suspense>
          </RouteGuard>
        )
      },

    ]
  }
];

export default routes;