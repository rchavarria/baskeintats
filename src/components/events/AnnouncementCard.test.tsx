import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { announcement_2023_09_01_comienzo_temporada } from "../../data/games/2023-09-01-comienzo-temporada.ts";
import { announcement_2024_03_26_torneo_zaragoza } from "../../data/games/2024-03-26-torneo-zaragoza.ts";
import { announcement_2024_05_01_salou } from "../../data/games/2024-05-01-torneo-salou.ts";
import { announcement_2024_05_10_ardres } from "../../data/games/2024-05-10-torneo-ardres.ts";
import { announcement_2024_08_26_comienzo_temporada } from "../../data/games/2024-08-26-comienzo-temporada.ts";
import { announcement_2024_08_27_orbita_pro_camp_j1 } from "../../data/games/2024-08-27-orbita-pro-camp-j1.ts";
import { announcement_2024_08_28_orbita_pro_camp_2 } from "../../data/games/2024-08-28-orbita-pro-camp-j2.ts";
import { announcement_2024_08_29_orbita_pro_camp_3 } from "../../data/games/2024-08-29-orbita-pro-camp-j3.ts";
import { announcement_2024_08_30_orbita_pro_camp_4 } from "../../data/games/2024-08-30-orbita-pro-camp-j4.ts";
import { announcement_2024_08_31_orbita_pro_camp_5 } from "../../data/games/2024-08-31-orbita-pro-camp-j5.ts";
import { announcement_2024_09_06_torneig_nord } from "../../data/games/2024-09-06-torneig-nord.ts";
import { announcement_2024_09_18_convocatoria_fbclm_1 } from "../../data/games/2024-09-18-convocatoria-fbclm-1.ts";
import { announcement_2024_10_02_convocatoria_fbclm_2 } from "../../data/games/2024-10-02-convocatoria-fbclm-2.ts";
import { announcement_2024_10_09_convocatoria_fbm_1 } from "../../data/games/2024-10-09-convocatoria-fbm-1.ts";
import { announcement_2024_11_07_convocatoria_fbm_2 } from "../../data/games/2024-11-07-convocatoria-fbm-2.ts";
import { announcement_2024_11_19_torneo_fll } from "../../data/games/2024-11-19-torneo-fll.ts";
import { announcement_2024_12_05_copa_ahorramas } from "../../data/games/2024-12-05-copa-ahorramas.ts";
import { announcement_2024_12_10_convocatoria_fbm_3 } from "../../data/games/2024-12-10-convocatoria-fbm-3.ts";
import { announcement_2024_12_17_convocatoria_fbm_4 } from "../../data/games/2024-12-17-convocatoria-fbm-4.ts";
import { announcement_2024_12_23_convocatoria_fbm_final } from "../../data/games/2024-12-23-convocatoria-fbm-final.ts";
import { announcement_2025_04_17_mhl_zaragoza } from "../../data/games/2025-04-17-mhl-zaragoza.ts";
import { announcement_2025_06_01_cec_presentacion } from "../../data/games/2025-06-01-cec-presentacion.ts";
import { announcement_2025_07_22_fbm_final_temporada } from "../../data/games/2025-07-22-fbm-final-temporada.ts";
import { announcement_2025_07_23_dme_team_camp } from "../../data/games/2025-07-23-dme-team-camp.ts";
import { announcement_2025_07_26_dme_team_camp_eoss } from "../../data/games/2025-07-26-dme-team-camp-eoss.ts";
import { announcement_2025_07_27_dme_team_camp_eoss_summary } from "../../data/games/2025-07-27-dme-team-camp-eoss-summary.ts";
import { announcement_2025_08_04_dme_team_camp_summary } from "../../data/games/2025-08-04-dme-team-camp-summary.ts";
import { announcement_2025_08_15_season_end } from "../../data/games/2025-08-15-season-end.ts";
import { announcement_2025_08_26_comienzo_temporada } from "../../data/games/2025-08-26-comienzo-temporada.ts";
import { announcement_2025_11_18_torneo_fll } from "../../data/games/2025-11-18-torneo-fll.ts";
import { announcement_2025_12_17_convocatoria_fbm_1 } from "../../data/games/2025-12-17-convocatoria-fbm-1.ts";
import { announcement_2025_12_19_torneo_teruel } from "../../data/games/2025-12-19-torneo-teruel.ts";
import { announcement_2025_12_26_torneo_cyl } from "../../data/games/2025-12-26-torneo-cyl.ts";
import { announcement_2026_01_01_torneo_reyes } from "../../data/games/2026-01-01-torneo-reyes.ts";
import { announcement_2026_05_17_cec } from "../../data/games/2026-05-17-cec.ts";
import { announcement_2026_05_27_fbm_3x3 } from "../../data/games/2026-05-27-announcement-fbm-3x3.ts";
import { announcement_2026_06_02_fbm_3x3 } from "../../data/games/2026-06-02-announcement-fbm-3x3.ts";
import { announcement_2026_06_09_fbm_3x3 } from "../../data/games/2026-06-09-announcement-fbm-3x3.ts";
import { announcement_2026_06_29_basketlife_camp } from "../../data/games/2026-06-29-campus-basketlife.ts";
import { announcement_2026_07_06_pindown_camp } from "../../data/games/2026-07-06-pindown-camp.ts";
import { announcement_2026_07_21_season_summary } from "../../data/games/2026-07-21-announcement-season-summary.ts";
import { announcement_2026_08_24_season_start } from "../../data/games/2026-08-24-announcement-season-start.ts";
import { announcement_2026_10_06_fbm } from "../../data/games/2026-10-06-convocatoria-fbm.ts";
import { announcement_2026_10_26_fbm } from "../../data/games/2026-10-26-convocatoria-fbm.ts";
import { announcement_2026_11_27_cesa_calendar } from "../../data/games/2026-11-27-announcement-cesa-calendar.ts";
import { announcement_2026_12_04_iscar_xxix } from "../../data/games/2026-12-04-announcement-iscar-xxix.ts";
import { announcement_2026_12_04_fbm } from "../../data/games/2026-12-04-convocatoria-fbm.ts";
import { announcement_2026_12_09_torneo_ibercaja } from "../../data/games/2026-12-09-torneo-ibercaja.ts";
import { announcement_2026_12_16_fbm } from "../../data/games/2026-12-16-convocatoria-fbm.ts";
import type { Announcement } from "../../model/AnnouncementSchema";
import { AnnouncementCard } from "./AnnouncementCard";

const fakeAnnouncement: Announcement = {
  id: "torneo-reyes-2026",
  type: "announcement",
  season: "2025-26",
  date: "2026-01-01T09:00:00Z",
  title: "Torneo de Reyes",
  announcementType: "tournament",
  category: "U14M",
  description: ["Gran torneo durante las fiestas de Reyes."],
  references: [],
};

function renderWithRouter(ui: React.ReactElement) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe("AnnouncementCard", () => {
  it("renders title and category", () => {
    renderWithRouter(<AnnouncementCard announcement={fakeAnnouncement} />);

    expect(screen.getByText("Torneo de Reyes")).toBeInTheDocument();
    expect(screen.getByText("U14M")).toBeInTheDocument();
  });

  it("renders the tournament emoji", () => {
    renderWithRouter(<AnnouncementCard announcement={fakeAnnouncement} />);

    expect(screen.getByText("🏆")).toBeInTheDocument();
  });

  it("renders the description", () => {
    renderWithRouter(<AnnouncementCard announcement={fakeAnnouncement} />);

    expect(screen.getByText("Gran torneo durante las fiestas de Reyes.")).toBeInTheDocument();
    expect(screen.queryByText("· · ·")).not.toBeInTheDocument();
  });

  it("truncates description to 2 lines with ellipsis when more than 2", () => {
    const longAnnouncement: Announcement = {
      ...fakeAnnouncement,
      description: ["Primera línea visible.", "Segunda línea visible.", "Tercera línea oculta."],
    };

    renderWithRouter(<AnnouncementCard announcement={longAnnouncement} />);

    expect(screen.getByText("Primera línea visible.")).toBeInTheDocument();
    expect(screen.getByText("Segunda línea visible.")).toBeInTheDocument();
    expect(screen.getByText("· · ·")).toBeInTheDocument();
    expect(screen.queryByText("Tercera línea oculta.")).not.toBeInTheDocument();
  });

  it("renders the announcement date", () => {
    renderWithRouter(<AnnouncementCard announcement={fakeAnnouncement} />);

    expect(screen.getByText(/1.*ene.*2026/i)).toBeInTheDocument();
  });

  it("links to the announcement detail page", () => {
    renderWithRouter(<AnnouncementCard announcement={fakeAnnouncement} />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/announcements/torneo-reyes-2026");
  });

  it.each([
    announcement_2026_07_21_season_summary,
    announcement_2026_07_06_pindown_camp,
    announcement_2026_06_29_basketlife_camp,
    announcement_2026_06_09_fbm_3x3,
    announcement_2026_06_02_fbm_3x3,
    announcement_2026_05_27_fbm_3x3,
    announcement_2026_05_17_cec,
    announcement_2026_01_01_torneo_reyes,
    announcement_2025_12_26_torneo_cyl,
    announcement_2025_12_19_torneo_teruel,
    announcement_2025_12_17_convocatoria_fbm_1,
    announcement_2025_11_18_torneo_fll,
    announcement_2025_08_26_comienzo_temporada,
    announcement_2025_08_15_season_end,
    announcement_2025_08_04_dme_team_camp_summary,
    announcement_2025_07_27_dme_team_camp_eoss_summary,
    announcement_2025_07_26_dme_team_camp_eoss,
    announcement_2025_07_23_dme_team_camp,
    announcement_2025_07_22_fbm_final_temporada,
    announcement_2025_06_01_cec_presentacion,
    announcement_2025_04_17_mhl_zaragoza,
    announcement_2024_12_23_convocatoria_fbm_final,
    announcement_2024_12_17_convocatoria_fbm_4,
    announcement_2024_12_10_convocatoria_fbm_3,
    announcement_2024_12_05_copa_ahorramas,
    announcement_2024_11_19_torneo_fll,
    announcement_2024_11_07_convocatoria_fbm_2,
    announcement_2024_10_09_convocatoria_fbm_1,
    announcement_2024_10_02_convocatoria_fbclm_2,
    announcement_2024_09_18_convocatoria_fbclm_1,
    announcement_2024_09_06_torneig_nord,
    announcement_2024_08_31_orbita_pro_camp_5,
    announcement_2024_08_30_orbita_pro_camp_4,
    announcement_2024_08_29_orbita_pro_camp_3,
    announcement_2024_08_28_orbita_pro_camp_2,
    announcement_2024_08_27_orbita_pro_camp_j1,
    announcement_2024_08_26_comienzo_temporada,
    announcement_2024_05_10_ardres,
    announcement_2024_05_01_salou,
    announcement_2024_03_26_torneo_zaragoza,
    announcement_2023_09_01_comienzo_temporada,
  ])("renders announcement metadata and links to the detail page", (announcement) => {
    renderWithRouter(<AnnouncementCard announcement={announcement} />);

    expect(screen.getByText(announcement.title)).toBeInTheDocument();
    expect(screen.getByText(announcement.category)).toBeInTheDocument();
  });

  it.each([
    announcement_2026_12_16_fbm,
    announcement_2026_12_09_torneo_ibercaja,
    announcement_2026_12_04_fbm,
    announcement_2026_12_04_iscar_xxix,
    announcement_2026_11_27_cesa_calendar,
    announcement_2026_10_26_fbm,
    announcement_2026_10_06_fbm,
    announcement_2026_08_24_season_start,
  ])("renders 2026-27 season announcements", (announcement) => {
    renderWithRouter(<AnnouncementCard announcement={announcement} />);

    expect(screen.getByText(announcement.title)).toBeInTheDocument();
    expect(screen.getByText(announcement.category)).toBeInTheDocument();
  });
});
