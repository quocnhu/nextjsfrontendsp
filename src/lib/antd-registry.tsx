"use client";

import React from "react";
import { useServerInsertedHTML } from "next/navigation";
import { createCache, extractStyle, StyleProvider } from "@ant-design/cssinjs";

export function AntdRegistry({ children }: { children: React.ReactNode }) {
  const cache = React.useMemo(() => createCache(), []);
  const [cacheInstance] = React.useState(cache);

  useServerInsertedHTML(() => (
    <style
      id="antd"
      dangerouslySetInnerHTML={{ __html: extractStyle(cacheInstance, true) }}
    />
  ));

  return (
    <StyleProvider cache={cacheInstance} hashPriority="high">
      {children}
    </StyleProvider>
  );
}
