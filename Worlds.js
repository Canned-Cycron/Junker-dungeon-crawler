console.log("Junker Dungeon Crawler Successfully Loaded...");
const a = [
    { id: 1, name: "toni" },
    { id: 2, name: "robotG" },
    { id: 3, name: "robotR" }
];

const id = 2;
const prop = "name";

const result = a.find(item => item.id === id);

if (result) {
    console.log(result[prop]);
}