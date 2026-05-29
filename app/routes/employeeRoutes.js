const express = require("express");
const router = express.Router();
const controller = require("../controllers/employeeController");

// $MATCH routes
router.get("/match/it-department", controller.getITEmployees);
router.get("/match/salary-above-50k", controller.getSalaryAbove50k);
router.get("/match/active", controller.getActiveEmployees);
router.get("/match/age-25-to-35", controller.getAgeRange25to35);
router.get("/match/kolkata-above-40k", controller.getKolkataSalaryAbove40k);

//  $GROUP
router.get("/group/count-by-dept", controller.countByDepartment);
router.get("/group/total-salary-by-dept", controller.totalSalaryByDepartment);
router.get("/group/avg-salary-by-dept", controller.avgSalaryByDepartment);
router.get("/group/max-salary-by-dept", controller.maxSalaryByDepartment);
router.get("/group/min-salary-by-dept", controller.minSalaryByDepartment);
router.get("/group/count-by-city", controller.countByCity);
router.get("/group/dept-more-than-5", controller.departmentsMoreThan5);

// $SORT
router.get("/sort/salary-asc", controller.sortBySalaryAsc);
router.get("/sort/salary-desc", controller.sortBySalaryDesc);
router.get("/sort/age-desc", controller.sortByAgeDesc);
router.get("/sort/dept-then-salary", controller.sortByDeptThenSalary);

// $LIMIT
router.get("/limit/top-5-highest-paid", controller.top5HighestPaid);
router.get("/limit/first-10", controller.first10Employees);
router.get("/limit/top-3-youngest", controller.top3Youngest);

// $SKIP
router.get("/skip/skip-first-5", controller.skipFirst5);
router.get("/skip/page-2-size-10", controller.page2Size10);
router.get("/skip/page-3-size-20", controller.page3Size20);

// $ADDFIELDS
router.get("/addfields/bonus", controller.addBonusField);
router.get("/addfields/annual-salary", controller.addAnnualSalary);
router.get("/addfields/salary-category", controller.addSalaryCategory);
router.get("/addfields/employee-label", controller.addEmployeeLabel);

// $SAMPLE
router.get("/sample/random-5", controller.getRandom5);
router.get("/sample/random-3-it", controller.getRandom3IT);

//  Mixed Aggregation
router.get("/mixed/top-5-dept-avg-salary", controller.top5DeptByAvgSalary);
router.get("/mixed/department-report", controller.departmentReport);

module.exports = router;
