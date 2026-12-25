function showPage(pageName) {
    document.getElementById("biodata").style.display = "none";
    document.getElementById("resume").style.display = "none";

    document.getElementById(pageName).style.display = "block";
}