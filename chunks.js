let cv1 = `### Marketer CV

    ### Personal Information

    - Name: John Doe
    - Contact: 123 Main St, Anytown, USA, 12345, johndoe@email.com, +1 123-456-7890
    - LinkedIn: [John Doe](https://www.linkedin.com/in/johndoe)

    ### Skills

    - Digital Marketing
    - Social Media Marketing
    - SEO
    - Email Marketing
    - Content Marketing
    - Analytics

    ### Experience

    ### Marketing Specialist, XYZ Company

    - Dates: January 2018 - Present

    - Description: Developed and implemented digital marketing campaigns to increase brand awareness and drive sales. Conducted market research to identify target audiences and develop effective marketing strategies.

    `
let chunks = [];
// Replace vuole 2 parametri
// 1. la stringa da cercare
// 2. la stringa da sostituire

let mystring = "CIao mi chiamo Francesco Francesco Francesco Francesco Francesco Talamona"
mystring = mystring.replace(/Francesco/g, "Giuseppe")
// console.log(mystring)
let unionstring = cv1.replace(/\n/g, ' ');
unionstring = unionstring.replace(/\s+/g, '.').split('###');
console.log(unionstring)


console.log(unionstring)
for (let i = 0; i < unionstring.length; i++) {
    if (unionstring[i] !== "") {
        // console.log(unionstring[i].replace(/\./g, ' ').trim())
        chunks.push(unionstring[i].replace(/\./g, ' ').trim());

    }
}


console.log(chunks)