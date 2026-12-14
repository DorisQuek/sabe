/* Programmes, years and sections. Studio files in data/studios/ add themselves to CONTENT. */
/* ---------- programmes, intakes, content ---------- */
const PROG=[
 {id:"ar",lvl:"Degree",name:"Architecture",full:"B.Sc. (Hons) in Architecture",months:[3,9],n:6,yrs:3},
 {id:"ia",lvl:"Degree",name:"Interior Architecture",full:"Degree in Interior Architecture",months:[3,9],n:6,yrs:3,tbc:1},
 {id:"march",lvl:"Master",name:"Architecture",full:"Master of Architecture",months:[3,9],n:4,yrs:2,tbc:1,slots:["Integrated Architecture Design 1","Integrated Architecture Design 2","Design Thesis 1","Design Thesis 2"]},
 {id:"dar",lvl:"Diploma",name:"Architecture",full:"Diploma in Architecture",months:[1,5,9],n:4,yrs:2,tbc:1,slots:["Introduction to Design Principles","Architecture Design Studio 1","Architectural Design Studio II","Architectural Design Studio 3"]},
 {id:"dia",lvl:"Diploma",name:"Interior Architecture",full:"Diploma in Interior Architecture",months:[1,5,9],n:4,yrs:2,tbc:1}
];
const YEARS=[2025,2026];
const MON=["","January","February","March","April","May","June","July","August","September","October","November","December"];
const PSHORT={ar:"Deg.AR",ia:"Deg.IA",march:"M.Arch",dar:"Dip.AR",dia:"Dip.IA"};
/* intake code ("2603-ar") → its studios; filled by data/studios/*.js */
const CONTENT={};

const GROUPS={community:{t:"Community",full:"Community and consultancy projects",d:"Live projects with communities and partners, and consultancy work for clients beyond the School."},
 courses:{t:"Experimental courses",full:"Experimental courses",d:"Electives, workshops and courses that try new ways of teaching, from materials and making to film."},
 publication:{t:"Publication",full:"Publications and press",d:"Books, articles and press about the School's studios, projects and people."},
 recognition:{t:"Recognition",full:"Awards, recognition, collaboration and hall of fame",d:"What the School's students, staff and projects have been recognised for, who they have worked with, and the people and works the School keeps as its hall of fame."}};
/* sec: the heading a category sits under on its group page (Community projects › Colllab, Community Architecture; ...) */
const CATS={"colllab":{g:"community",sec:"Community projects",t:"Colllab",d:"Community projects by Colllab with SABE students and staff, since 2020."},
 "community-projects":{g:"community",sec:"Community projects",t:"Community Architecture",d:"On-site projects, festivals and live builds with communities and partners."},
 "consultancy":{g:"community",sec:"Consultancy projects",t:"Consultancy",d:"Design and research consultancy for clients and partners beyond the School."},
 "material-fab":{g:"courses",sec:"Experimental courses",t:"Material & Tectonic",d:"Electives and workshops on materials, how they join and how they are built, from hand making to digital fabrication."},
 "past-studios":{g:"studios",t:"Design studios",d:"Design studios from earlier years, shown under their year on the Design studios page."},
 "drawing":{g:"courses",sec:"Experimental courses",t:"Drawing",d:"Courses in drawing as a way of seeing: measured drawing, sketching and hand rendering."},
 "cinematic":{g:"courses",sec:"Experimental courses",t:"Cinematic Architecture",d:"Courses that read the city through walking, framing and film."},
 "books":{g:"publication",sec:"Self-published",t:"Books",d:"Books by the School and its lecturers, and yearbooks from the studios."},
 "handbooks":{g:"publication",sec:"Self-published",t:"Handbooks",d:"Construction handbooks from Colllab live builds. Click a handbook to turn its pages."},
 "press":{g:"publication",sec:"Featured in",t:"Press",d:"Newspaper and magazine features about the School's studios, projects and people."},
 "awards":{g:"recognition",t:"Awards",d:"Awards and competitions won by students, staff and projects."},
 "exhibitions":{g:"recognition",t:"Exhibitions and invitations",d:"Exhibitions, invitations, juries and other public recognition."},
 "collaboration":{g:"recognition",t:"Collaboration",d:"Partners in industry, government, NGOs and other universities."},
 "hall-of-fame":{g:"recognition",t:"Hall of fame",d:"Outstanding graduates, works and people the School keeps on record."}};
