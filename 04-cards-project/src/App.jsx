
import Card from "./components/card";

const App = () => {

  const jobs = [
  {
    brandLogo: "https://imgs.search.brave.com/IEVm-jXm8fqTB8_sBrFF5mP5h1DkJEZCdii2h-CVSw4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/bWFrZXJyLmFpL2Js/b2cvd3AtY29udGVu/dC91cGxvYWRzLzIw/MjQvMDEvZ29vZ2xl/LWxvZ28tMTAyNHg2/MTUucG5n",
    company: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/g_rgp39BFv3RS4i-NGBL5Wg-UUCboLsxgp96a8QNDFo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/dGhlYnVzaW5lc3N0/b29sa2l0LmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNS8w/OC9hbWF6b24tbG9n/by0xLnBuZw",
    company: "Amazon",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo:"https://imgs.search.brave.com/DtFedQrMilQapPBvbOTw9QptxIYh8NmzlXH8XqN0xqw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tdmVj/dG9yL21ldGEtY29t/cGFueS1sb2dvXzI2/NTMzOS02NjcuanBn/P2dhPUdBMS4xLjQy/ODc3MDI3NC4xNzk4/MzA0MTYwJnNlbXQ9/YWlzX2h5YnJpZCZ3/PTc0MCZxPTgw",
    company: "Meta",
    datePosted: "2 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/egku6TbamOaZCx0D2r-9J3GQwV0KLhpNFcEfZm9y64w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L2tZ/WWRNRDg2TVlROXVa/bXN1dWNpclMuanBn",
    company: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/7R6Pdj4-JsVhAvtgH3kjxqKcw8KeUdBdd_wG8xlrF9M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLmlu/c2lkZXIuY29tLzYz/MGNlMmZmNDE3YTBh/MDAxOTEwODEzOD93/aWR0aD02MDAmZm9y/bWF0PWpwZWcmYXV0/bz13ZWJw",
    company: "Netflix",
    datePosted: "3 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Remote"
  },
  {
    brandLogo: "https://imgs.search.brave.com/zPIFOKb8jRxNbX9fmwqA1ZVo42Frnk6fpZ6ArP7iy5k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2NkLzc3/L2UwL2NkNzdlMDRk/OWZlMWE0YWM2NmEy/NjY5M2QwNWUwMmM0/LmpwZw",
    company: "Microsoft",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/QNnrIVPzrLeryT4-efMecCGu0ztqw0Zpsw4yy2zJV8w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L01Q/UWhmRzlrYTlKNUp1/MnJ5ZER3RVkuanBn",
    company: "Adobe",
    datePosted: "2 weeks ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/dqiecq3I1DPIYH-taPCWIJWpqmCJVOO-9VRITTbICfo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/d2lrLmNvbS9jb250/ZW50L3VwbG9hZHMv/aW1hZ2VzL3RfbnZp/ZGlhLWhvcml6b250/YWw0ODIzLmxvZ293/aWsuY29tLndlYnA",
    company: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Pune, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/XQ2JtyylkJbSoQBguZJCY6XSjKNEOUm0xBZ5OQRV66w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzFmL2Ey/LzQ2LzFmYTI0NmE3/ZmIxZTIwNzJkZjhi/OGJmMGY4YjMwZDI2/LmpwZw",
    company: "IBM",
    datePosted: "3 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$48/hour",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/xslpqgKuVpII1peXslyH4xL8EWer54d_RgRz8BvMi8M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/d29ybGR2ZWN0b3Js/b2dvLmNvbS9sb2dv/cy9vcmFjbGUtMS5z/dmc",
    company: "Oracle",
    datePosted: "10 weeks ago",
    post: "Database Administrator",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$58/hour",
    location: "Gurgaon, India"
  }
];

console.log(jobs);
  return (
    <div className="parent">
      {jobs.map(function(elem,idx){
        return <Card company={elem.company} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1}
          tag2={elem.tag2} pay={elem.pay} location={elem.location} brandLogo={elem.brandLogo}/>
      })}
    </div>

  );
};

export default App;
