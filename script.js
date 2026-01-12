// Wait for the DOM to fully load
document.addEventListener("DOMContentLoaded", function () {
	const navbar = document.getElementById("navbar");

	// Listen for the scroll event
	window.addEventListener("scroll", function () {
		// If user scrolls down more than 50px
		if (window.scrollY > 50) {
			navbar.classList.add("scrolled");
		} else {
			// If user is at the top
			navbar.classList.remove("scrolled");
		}
	});
});
