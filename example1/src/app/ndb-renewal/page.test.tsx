import { render, screen } from "@testing-library/react";
import NdbRenewalPage from "./page";
import { HERO, SERVICES, NEWS, RECRUIT, CONTACT } from "@/lib/ndb-renewal-data";

describe("/ndb-renewal ページ", () => {
  it("ページコンポーネントが描画できる", () => {
    const { container } = render(<NdbRenewalPage />);
    expect(container).not.toBeEmptyDOMElement();
  });

  it("ヒーローの見出しが表示される", () => {
    render(<NdbRenewalPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(HERO.tagline);
  });

  it("サービス3件がすべて表示される", () => {
    render(<NdbRenewalPage />);
    expect(SERVICES).toHaveLength(3);
    for (const service of SERVICES) {
      expect(screen.getByText(service.title)).toBeInTheDocument();
    }
  });

  it("会社の特徴セクションが表示される", () => {
    render(<NdbRenewalPage />);
    expect(screen.getByRole("heading", { name: "信頼の根拠" })).toBeInTheDocument();
  });

  it("お知らせが表示される", () => {
    render(<NdbRenewalPage />);
    for (const item of NEWS) {
      expect(screen.getByText(item.title)).toBeInTheDocument();
    }
  });

  it("採用向けセクションが表示される", () => {
    render(<NdbRenewalPage />);
    expect(screen.getByText(RECRUIT.heading)).toBeInTheDocument();
  });

  it("お問い合わせ導線が表示される", () => {
    render(<NdbRenewalPage />);
    expect(screen.getByText(CONTACT.ctaLabel)).toBeInTheDocument();
  });
});
