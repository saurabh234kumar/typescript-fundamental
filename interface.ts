interface info {
    name: string;
    age: number;
    grade: string;
    subjects: string[];
}   

interface teacherType extends info {
    college: string;
}

var studentObj: info = {
    name: "Jane Smith",
    age: 17,
    grade: "11th",
    subjects: ["English", "Biology", "Chemistry"]
};

var teacherObj: teacherType = {
    name: "Anil Kumar",
    age: 45,
    grade: "11th",
    subjects: ["English", "Biology", "Chemistry"],
    college: 'ABC'
};

