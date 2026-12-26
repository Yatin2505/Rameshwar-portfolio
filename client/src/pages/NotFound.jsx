import { Link } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import { IconArrow, PageHero } from "../components/ui.jsx";

export default function NotFound() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t("ui.notFoundTitle")} lead={t("ui.notFoundText")} />
      <section className="section">
        <div className="container">
          <Link className="btn btn-primary" to="/">
            <span>{t("ui.home")}</span>
            <IconArrow size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
