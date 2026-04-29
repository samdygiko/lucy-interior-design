import Nav from "./components/Nav";
import EditorialOpen from "./components/EditorialOpen";
import IndexList from "./components/IndexList";
import ProjectSpread from "./components/ProjectSpread";
import KenBurnsGrid from "./components/KenBurnsGrid";
import MaterialsStrip from "./components/MaterialsStrip";
import LetterFromLucy from "./components/LetterFromLucy";
import Visit from "./components/Visit";
import SiteFooter from "./components/SiteFooter";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <EditorialOpen />
        <IndexList />
        <ProjectSpread
          id="project-1"
          index="01 — A house in Hodge Hill"
          name="A house that holds the morning"
          year="2026"
          scope={[
            "Whole-home redesign",
            "Joinery, lighting, soft furnishings",
            "Birmingham, B34",
          ]}
          imageSrc="/images/unsplash/minimal-interior.jpg"
          imageAlt="A pared-back living room with low oak furniture in a wide format frame"
          imageWidth={2000}
          imageHeight={1055}
          imageOnRight={true}
        />
        <ProjectSpread
          id="project-2"
          index="02 — Soft media wall"
          name="A wall built around the fire"
          year="2025"
          scope={[
            "Single-room study",
            "Bespoke media wall and cabinetry",
            "Hodge Hill, Birmingham",
          ]}
          imageSrc="/images/unsplash/birmingham-townhouse.jpg"
          imageAlt="A warm Birmingham townhouse interior with timber detailing and soft lamplight"
          imageWidth={2000}
          imageHeight={1333}
          imageOnRight={false}
        />
        <KenBurnsGrid />
        <MaterialsStrip />
        <LetterFromLucy />
        <Visit />
      </main>
      <SiteFooter />
    </>
  );
}
