'use client';

import { Component, type ReactNode } from 'react';

interface Props {
  /** What stays on screen if the 3D scene can't run. */
  fallback: ReactNode;
  children: ReactNode;
}

/**
 * The 3D skies are decoration. If a model fails to download or the device has no
 * WebGL, the error stops here and the page keeps its gradient sky, instead of
 * taking the whole page down with it.
 */
export default class SceneBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
