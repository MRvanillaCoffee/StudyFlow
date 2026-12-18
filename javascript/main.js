import { assignments } from "./assignments.js";

import {
  getPendingAssignments,
  getAssignmentTitles,
  getAssignmentById,
  getStatistics,
  getHighPriorityAssignments,
  getAssignmentByCourse,
  getCompletedPercentage,
  searchAssigments,
} from "./assignmentUtils.js";

console.log("Pending assignments:");
console.log(getPendingAssignments(assignments));

console.log("Assignment titles:");
console.log(getAssignmentTitles(assignments));

console.log("Assignment with ID 2:");
console.log(getAssignmentById(assignments, 2));

console.log("Assignment statistics:");
console.log(getStatistics(assignments));

console.log("High Priority Assignments:");
console.log(getHighPriorityAssignments(assignments));

console.log("Assignment By coursename:");
console.log(getAssignmentByCourse(assignments, "Web Programming"));

console.log("Completed Assignment");
console.log(getCompletedPercentage(assignments));

console.log("Search Assignment");
console.log(searchAssigments(assignments,"database"));


