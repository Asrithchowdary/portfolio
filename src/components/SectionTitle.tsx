// import type { ReactNode } from "react";

// export default function SectionTitle({ children }: { children: ReactNode }) {
//   return (
//     <div className="card-title">
//       <span className="corner tl" />
//       <span className="corner tr" />
//       <span className="corner bl" />
//       <span className="corner br" />
//       {children}
//     </div>
//   );
// }

import type { ReactNode } from "react";

export default function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="section-title-wrap">
      <h2 className="section-title">{children}</h2>
    </div>
  );
}