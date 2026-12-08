
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Emmanuel Okimo Alfonce",
    location: "Kenya",
    goals: [
        "Become a professional full-stack software developer",
        "Learn TypeScript and JavaScript",
        "Build useful real-world applications",
        "Collaborate with other developers"
    ],
    githubUrl: "https://github.com/emmanuelokimo5-hue"
};

function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}, and I am from ${member.location}. My goals are to ${member.goals.join(", ")}. You can find me on GitHub at ${member.githubUrl}.`;
}

console.log(introduce(member));
