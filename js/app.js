const { createApp, ref } = Vue;

createApp({
  setup() {
    const employees = ref(JSON.parse(localStorage.getItem("mt_employees")) || window.initialEmployeeDataset);
    const leaveRequests = ref(JSON.parse(localStorage.getItem("mt_leave")) || window.initialLeaveDataset);

    const currentTab = ref("directory");

    const syncStorage = () => {
      localStorage.setItem("mt_employees", JSON.stringify(employees.value));
      localStorage.setItem("mt_leave", JSON.stringify(leaveRequests.value));
    };

    const calculateGrossPay = (rate, hours) => {
      return rate * hours;
    };

    const formatCurrency = (value) => {
      return "R " + value.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    const handleLeaveAction = (requestId, action) => {
      const request = leaveRequests.value.find((r) => r.id === requestId);
      if (!request) return;

      if (action === "Approve") {
        const employee = employees.value.find((e) => e.id === request.employeeId);
        if (employee && employee.leaveBalance >= request.days) {
          employee.leaveBalance -= request.days;
          request.status = "Approved";
        } else {
          alert("Insufficient leave balance available.");
          request.status = "Denied";
        }
      } else {
        request.status = "Denied";
      }
      syncStorage();
    };

    return {
      employees,
      leaveRequests,
      currentTab,
      calculateGrossPay,
      formatCurrency,
      handleLeaveAction,
    };
  },
}).mount("#app");
