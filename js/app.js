
// SMARTDINE - MAIN APPLICATION

document.addEventListener("DOMContentLoaded", function () {

    // CURRENT DATE
    const dateElement = document.getElementById("currentDate");

    function updateDate() {
        const today = new Date();

        dateElement.textContent = today.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    updateDate();


    // MOBILE SIDEBAR
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");

    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("open");
    });


    // NAVIGATION
    const navLinks = document.querySelectorAll(".nav-link");
    const dashboardPage = document.getElementById("dashboardPage");
    const otherPage = document.getElementById("otherPage");

    const pageTitle = document.getElementById("pageTitle");
    const breadcrumbName = document.getElementById("breadcrumbName");
    const otherPageTitle = document.getElementById("otherPageTitle");

    function showPage(pageName) {

        navLinks.forEach(function (link) {
            link.classList.remove("active");
        });

        const selectedLink = document.querySelector(
            `.nav-link[data-page="${pageName}"]`
        );

        if (selectedLink) {
            selectedLink.classList.add("active");
        }

        if (pageName === "dashboard") {

            dashboardPage.classList.remove("hidden");
            otherPage.classList.add("hidden");

            pageTitle.textContent = "Dashboard Overview";
            breadcrumbName.textContent = "Dashboard";

        } else {

            dashboardPage.classList.add("hidden");
            otherPage.classList.remove("hidden");

            const title = pageName.replace(/\b\w/g, function (letter) {
                return letter.toUpperCase();
            });

            pageTitle.textContent = title;
            breadcrumbName.textContent = title;
            otherPageTitle.textContent = title;

        }

        sidebar.classList.remove("open");
    }


    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const pageName = link.dataset.page;

            showPage(pageName);

        });

    });


    // BACK TO DASHBOARD
    document.getElementById("backDashboard")
        .addEventListener("click", function () {

            showPage("dashboard");

        });


    // ADD MENU ITEM BUTTON
    document.getElementById("addMenuButton")
        .addEventListener("click", function () {

            showPage("menu");

        });


    // VIEW ALL ORDERS
    document.getElementById("viewAllOrders")
        .addEventListener("click", function () {

            showPage("orders");

        });


    // VIEW TABLES
    document.getElementById("viewTables")
        .addEventListener("click", function () {

            showPage("tables");

        });


    // SALES FILTER
    const salesFilter = document.getElementById("salesFilter");
    const revenueValue = document.getElementById("revenueValue");
    const bars = document.querySelectorAll(".bar");

    const weeklyData = [45, 65, 52, 82, 70, 95, 60];
    const monthlyData = [40, 75, 60, 90, 55, 85, 100];

    salesFilter.addEventListener("change", function () {

        const isMonthly = salesFilter.value === "month";

        const data = isMonthly ? monthlyData : weeklyData;

        bars.forEach(function (bar, index) {

            bar.style.height = data[index] + "%";

        });

        revenueValue.textContent = isMonthly ? "₹1,86,500" : "₹48,250";

    });


    // NOTIFICATIONS
    document.getElementById("notificationButton")
        .addEventListener("click", function () {

            showToast("You have 5 sample notifications.");

        });


    // SUPPORT BUTTON
    document.getElementById("helpButton")
        .addEventListener("click", function () {

            showToast("Support section will be available soon.");

        });


    // TOAST MESSAGE
    function showToast(message) {

        const toast = document.getElementById("toast");

        toast.textContent = message;
        toast.classList.add("show");

        setTimeout(function () {

            toast.classList.remove("show");

        }, 2500);

    }


    console.log("SmartDine dashboard loaded successfully!");

});
