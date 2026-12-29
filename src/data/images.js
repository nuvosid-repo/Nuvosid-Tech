// Central list of site photography.
// ⚠️ PLACEHOLDER STOCK PHOTOS (Unsplash License) — replace the files in
// src/assets/stock with real NUVOSID Technology office/team photos (same file names)
// when available. See src/assets/stock/CREDITS.md.
// Static imports let next/image generate size info and a blur-up placeholder.
import heroTeamJpg from "@/assets/stock/hero-team.jpg";
import clientMeetingJpg from "@/assets/stock/client-meeting.jpg";
import analyticsLaptopJpg from "@/assets/stock/analytics-laptop.jpg";
import codeDarkJpg from "@/assets/stock/code-dark.jpg";
import officeHallJpg from "@/assets/stock/office-hall.jpg";
import officeLoftJpg from "@/assets/stock/office-loft.jpg";
import officeWindowJpg from "@/assets/stock/office-window.jpg";
import serviceCloudJpg from "@/assets/stock/service-cloud.jpg";
import serviceEcommerceJpg from "@/assets/stock/service-ecommerce.jpg";
import serviceMobileJpg from "@/assets/stock/service-mobile.jpg";
import serviceSoftwareJpg from "@/assets/stock/service-software.jpg";
import serviceWebappJpg from "@/assets/stock/service-webapp.jpg";
import serviceWebsiteJpg from "@/assets/stock/service-website.jpg";
import teamCollabJpg from "@/assets/stock/team-collab.jpg";
import teamDiscussionJpg from "@/assets/stock/team-discussion.jpg";
import teamLaptopsJpg from "@/assets/stock/team-laptops.jpg";
import teamMeetingJpg from "@/assets/stock/team-meeting.jpg";
import teamPresentationJpg from "@/assets/stock/team-presentation.jpg";
import teamWorkshopJpg from "@/assets/stock/team-workshop.jpg";
import academyHomeJpg from "@/assets/work/academy-home.jpg";
import academyCoursesJpg from "@/assets/work/academy-courses.jpg";
import academyWorkshopsJpg from "@/assets/work/academy-workshops.jpg";
import academyPlacementJpg from "@/assets/work/academy-placement.jpg";
import academyAboutJpg from "@/assets/work/academy-about.jpg";
import nuvosidHomeJpg from "@/assets/work/nuvosid-home.jpg";
import nuvosidServicesJpg from "@/assets/work/nuvosid-services.jpg";
import techHomeJpg from "@/assets/work/tech-home.jpg";

const img = (src, alt) => ({ src, alt });

export const images = {
  heroTeam: img(heroTeamJpg, "Development team working together on laptops"),
  clientMeeting: img(clientMeetingJpg, "Client and consultant celebrating a successful project meeting"),
  teamLaptops: img(teamLaptopsJpg, "Team collaborating around laptops at a shared table"),
  teamCollab: img(teamCollabJpg, "Two developers reviewing code together on a monitor"),
  teamWorkshop: img(teamWorkshopJpg, "Product workshop with sticky notes on a whiteboard"),
  officeLoft: img(officeLoftJpg, "Bright open-plan studio workspace"),
  officeWindow: img(officeWindowJpg, "Quiet desk by large office windows"),
  officeHall: img(officeHallJpg, "Modern office corridor"),
  teamPresentation: img(teamPresentationJpg, "Team presentation in an open studio"),
  teamMeeting: img(teamMeetingJpg, "Planning meeting around a conference table"),
  teamDiscussion: img(teamDiscussionJpg, "Small team discussion over laptops"),
  codeDark: img(codeDarkJpg, "Source code on a laptop screen in a dark room"),
  analyticsLaptop: img(analyticsLaptopJpg, "Analytics dashboard open on a laptop"),
};

// Keyed by service id (src/data/services.js)
export const serviceImages = {
  "website-development": img(serviceWebsiteJpg, "Laptop showing website code on a clean desk"),
  "ecommerce-development": img(serviceEcommerceJpg, "Customer paying at a shop counter"),
  "web-application-development": img(serviceWebappJpg, "Web application dashboard with charts"),
  "admin-panels-portals": img(serviceSoftwareJpg, "Close-up of application source code"),
  "mobile-app-development": img(serviceMobileJpg, "Developer testing a mobile app next to a laptop"),
  "cloud-solutions": img(serviceCloudJpg, "Server racks in a data centre"),
  "social-media-marketing": img(analyticsLaptopJpg, "Analytics dashboard open on a laptop"),
};

// Screenshots of live websites built by NUVOSID Technology (src/assets/work).

export const workImages = {
  academyHome: img(academyHomeJpg, "Nuvosid Academy of Design website — home page"),
  academyCourses: img(academyCoursesJpg, "Nuvosid Academy of Design website — programmes page"),
  academyWorkshops: img(academyWorkshopsJpg, "Nuvosid Academy of Design website — masterclasses page"),
  academyPlacement: img(academyPlacementJpg, "Nuvosid Academy of Design website — placement page"),
  academyAbout: img(academyAboutJpg, "Nuvosid Academy of Design website — about page"),
  nuvosidHome: img(nuvosidHomeJpg, "Nuvosid construction company website — home page"),
  nuvosidServices: img(nuvosidServicesJpg, "Nuvosid website — construction, consultancy and academy services"),
  techHome: img(techHomeJpg, "NUVOSID Technology website — home page"),
};
