export default function MobileContainer({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <div className="mobile-wrapper">
        <div className="mobile">{children}</div>
      </div>
    );
  }
  