import type {ComponentProps, ReactNode} from 'react';
import MDXComponents from '@theme-original/MDXComponents';

function Table({children, ...props}: ComponentProps<'table'>): ReactNode {
  return (
    <div className="seo-table-scroll">
      <table {...props}>{children}</table>
    </div>
  );
}

export default {
  ...MDXComponents,
  table: Table,
};
