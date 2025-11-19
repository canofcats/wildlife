/* Task 1: Track Animal Sightings */
// TODO: Write a function with rest parameters to print sightings of different animals within the sanctuary. This function should accept an arbitrary number of animal names.
function trackAnimalSightings(...animals) {
  console.log(`Animal Sightings : ${animals}`);
}
/* Task 2: Merge Habitat Areas */
const forestHabitats = ["Forest A", "Forest B"];
const savannahHabitats = ["Savannah C", "Savannah D"];

// TODO: You are given two arrays of habitat names. Use the spread operator to combine them into a comprehensive list of protected areas within the sanctuary.
const mergedHabitats = [...forestHabitats, ...savannahHabitats];
console.log(`Merged Habitats: ${mergedHabitats}`);
/* Task 3: Update Conservation Status */
const rhinoStatus = {
  population: 500,
  status: "Endangered",
};
// TODO: You are given an object representing an animal's conservation status. Use the spread operator to update this status with new information, such as an increase in population or a change in habitat.
const updatedRhinoStatus = {
  ...rhinoStatus,
  population: 600,
  status: "Endangered",
};
console.log(`Updated Rhino Status: ${updatedRhinoStatus}`);
/* Task 4: Catalog Genetic Diversity */
const lionProfile = {
  name: "Leo",
  age: 5,
  species: "Lion",
};
// TODO: Duplicate an animal profile object using a shallow copy. Add genetic diversity information using the `genetics` property to this copy. Observe and explain how changes to nested properties affect both the original and the copied object.
const lionGeneticProfile = {
  ...lionProfile,
  genetics: "Good Stuff!",
};
console.log(`Lion Profile ${lionProfile}`);
console.log(`Lion Genetic Profile ${lionGeneticProfile}`);
/*
 * Observations: The original profile is left unchanged and the copied one is the only one affected.
 * TODO: Explain here. I think the question referring to memory location not being altered in copies but truly I do not understand what this is trying to get me to elaborate on.
 */

/* Task 5: Analyze Ecosystem Health */
const ecosystemHealth = {
  waterQuality: "Good",
  foodSupply: {
    herbivores: "Abundant",
    carnivores: "Sufficient",
  },
};

// TODO: You are given an object with a nested structure detailing the ecosystem's health, including water quality and food supply. Perform a shallow copy and modify a nested property. Observe and explain how changes to nested properties affect both the original and the copied object.
const ecosystemHealthUpdate = {
  ...ecosystemHealth,
  foodSupply: { ...ecosystemHealth.foodSupply, herbivores: "Abysmal" },
};
console.log(`Ecosystem Health: ${ecosystemHealth}`);
console.log(`Updated Ecosystem Health: ${ecosystemHealthUpdate}`);
/*
 * Observations: The original object is left unchanged and only the copied one is altered by the updated herbivores section.
 * TODO: Explain here. The original won't change since it's a shallow copy I'm still not sure exactly what this is trying to get me to elaborate on
 */
