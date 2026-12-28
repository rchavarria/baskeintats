import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { scouting_2026_07_12_spain_france } from "../data/games/2026-07-12-scouting-spain-france.ts";
import { scouting_2026_07_16_example } from "../data/games/2026-07-16-scouting-example.ts";
import { scouting_2026_07_23_spain_france } from "../data/games/2026-07-23-scouting-spain-france.ts";
import { scouting_2026_08_14_spain_latvia } from "../data/games/2026-08-14-scouting-spain-latvia.ts";
import { scouting_2026_12_27_catalunya_madrid } from "../data/games/2026-12-27-scouting-catalunya-madrid.ts";
import { scouting_2026_12_28_madrid_aragon } from "../data/games/2026-12-28-scouting-madrid-aragon.ts";
import { ScoutingDetailPage } from "./ScoutingDetailPage";

function renderWithRoute(scoutingId: string) {
  return render(
    <MemoryRouter initialEntries={[`/scouting/${scoutingId}`]}>
      <Routes>
        <Route path="/scouting/:scoutingId" element={<ScoutingDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ScoutingDetailPage", () => {
  it("renders empty state for unknown id", () => {
    renderWithRoute("scouting-does-not-exist");
    expect(screen.getByText(/scouting no encontrado/i)).toBeInTheDocument();
  });

  it("renders scouting references", () => {
    renderWithRoute(scouting_2026_12_27_catalunya_madrid.id);

    expect(screen.getByRole("link", { name: /Estadísticas del partido/i })).toHaveAttribute(
      "href",
      "https://www.fbcv.es/competiciones/partido?id=79431",
    );
    expect(screen.getByRole("link", { name: /Página oficial del torneo/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Imágenes del partido/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Crónica del torneo/i })).toBeInTheDocument();
  });

  it("omits the references section when there are no references", () => {
    renderWithRoute(scouting_2026_07_16_example.id);
    expect(screen.queryByText(/Enlaces de interés/i)).not.toBeInTheDocument();
  });

  it.each([
    scouting_2026_12_28_madrid_aragon,
    scouting_2026_12_27_catalunya_madrid,
    scouting_2026_07_16_example,
    scouting_2026_07_12_spain_france,
    scouting_2026_07_23_spain_france,
    scouting_2026_08_14_spain_latvia,
  ])("renders real example data without errors", (scouting) => {
    renderWithRoute(scouting.id);

    // title
    expect(screen.getByText(scouting.title)).toBeInTheDocument();
    expect(screen.getByText(scouting.category)).toBeInTheDocument();

    // description lines
    for (const line of scouting.description) {
      expect(screen.getByText(line)).toBeInTheDocument();
    }

    // video link
    const videoLink = screen.getByRole("link", { name: /ver vídeo principal/i });
    expect(videoLink).toHaveAttribute("href", scouting.video);

    // clips
    for (const clip of scouting.clips) {
      expect(screen.getByText(clip.start)).toBeInTheDocument();
      expect(screen.getByText(clip.description)).toBeInTheDocument();
    }
  });
});
