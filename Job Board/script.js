let jobs=[
{
title:"Frontend Developer",
company:"ABC Technologies",
location:"Hyderabad",
salary:"5 LPA"
},
{
title:"Java Developer",
company:"XYZ Pvt Ltd",
location:"Bangalore",
salary:"7 LPA"
},
{
title:"Python Developer",
company:"Infosys",
location:"Chennai",
salary:"6 LPA"
}
];
displayJobs(jobs);
function displayJobs(data){
let output="";
data.forEach(function(job){
output+=`
<div class="card">
<h2>${job.title}</h2>
<p>
${job.company}
</p>
<p>
${job.location}
</p>
<p>
${job.salary}
</p>
<button onclick="applyJob()">
Apply
</button>
</div>
`;
});
document.getElementById("jobs").innerHTML=output;
}
function searchJobs(){
let value=
document.getElementById("search")
.value.toLowerCase();
let filtered=jobs.filter(function(job){
return job.title
.toLowerCase()
.includes(value);
});
displayJobs(filtered);
}
function applyJob(){
document.getElementById("details").innerHTML=
`
<h2>
Application Submitted
</h2>
<p>
Thank you for applying.
</p>
`;
}