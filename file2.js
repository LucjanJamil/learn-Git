hello
hello

class Student {
    constructor(name, class_name, age , level) {
        this.name = name;
        this.class_name = class_name;
        this.age = age;
        this.level = level
    }


    getRegistered() {
        const details ={
            fullname: this.name,
            className: this.class_name,
            age: this.age,
            level: this.level,
            register: () => {
                return `Dear ${details.fullname}, you have been registered successfully on Amuta.
                \n Please check your information incase of errors
                >| ${details.className}
                >| ${details.age} years
                >| ${details.level}
                `
            }
        }
        return details.register()
    }
}


const student1 = new Student("Lucjan Jamil", "Senior Six", 19, "High school");
const student2 = new Student("Louis Isaac", "Senior five", 20, "High school");

console.log(student1.getRegistered())