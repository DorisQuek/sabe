// Pedagogy, on the home page below the map: the words.
// The diagrams themselves are in data/pedagogy-slides.js, traced from the dean's slides (do not edit that file by hand).
// Each part lists its slides in order. head and text are the slide's own words, shown on the left;
// hide lists the slide's text boxes taken out of the diagram because their words are shown on the left.
// align: where the diagrams of a part line up: "circle" (the centre circle), "common" (the shared area), "middle" (the largest circle).
// Text is provisional: Doris will send the final words (2026-12-15).
window.PEDAGOGY = {
  title: "Pedagogy",
  credit: "Pedagogical diagram by Asst. Prof Teoh Chee Keong",
  parts: [
    {
      id: "circle", n: "01", title: "Cultural circle", align: "circle",
      slides: [
        { slide: 7, hide: ["3"], head: "", text: "The significance of community building is to strengthen the sense of group identity and form a collective consciousness through the values carried by everyday practices. The so-called collective consciousness and even the shared values formed by it play an important role in social stability and harmony. When a community shares common values, it means that they also have the foundation for forming a cultural circle." },
        { slide: 8, hide: ["2", "3"], head: "Cultural circle", text: "The values of a community stem from the most basic cultural unit of the community, namely family relationships. As family members expand, or they are connected to other families due to the principle of a suitable environment for survival, the social behavior that occurs makes the unit family cultural circle further develop into a more complex community cultural circle. From this stage onwards, individuals in the cultural circle possess both the values of the family cultural circle and the values of the community cultural circle of the area where they live." },
        { slide: 9, head: "", text: "" },
        { slide: 10, head: "", text: "" },
        { slide: 11, head: "", text: "" }
      ]
    },
    {
      id: "common", n: "02", title: "The Common", align: "common",
      slides: [
        { slide: 12, head: "", text: "" },
        { slide: 13, head: "", text: "" },
        { slide: 14, head: "", text: "" },
        { slide: 15, head: "", text: "" }
      ]
    },
    {
      id: "network", n: "03", title: "Borderless Network", align: "middle",
      slides: [
        { slide: 16, hide: ["2", "6", "3", "5"], head: "Simulative-based pedagogy", text: "[Gap] Academic outputs only simulate the possible solution…" },
        { slide: 18, hide: ["4", "53"], head: "Borderless Network", text: "Active and vibrant industry-government-academia-community strategic engagement since 2009." }
      ]
    }
  ]
};
