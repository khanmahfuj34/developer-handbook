import React from 'react';
import { useApp } from '../context/AppContext.jsx';
import { getRoutePathForTarget } from '../data/seoRoutes.js';

export function RouteLink({ target = {}, onClick, children, ...rest }) {
  const { goHome, navigateToTarget } = useApp();
  const baseUrl = import.meta.env?.BASE_URL || '/';
  const href = getRoutePathForTarget(target, baseUrl);

  const handleClick = (event) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    event.preventDefault();
    if (!target || (!target.partId && !target.hubId)) {
      goHome(true);
    } else {
      navigateToTarget(target);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
