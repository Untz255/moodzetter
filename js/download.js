export async function downloadBoard(boardElement) {

    if (!boardElement || !boardElement.querySelector(".generated-board")) {
        console.error("No generated mood board to download.");
        return false;
    }

    try {
        const html2canvas = (
            await import("https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/+esm")
        ).default;

        const canvas = await html2canvas(boardElement, {
            backgroundColor: "#f8f4eb",
            scale: 2
        });

        const link = document.createElement("a");

        link.download = "moodzetter-board.png";
        link.href = canvas.toDataURL("image/png");

        link.click();

        return true;

    } catch (err) {
        console.error("Could not download mood board:", err);
        return false;
    }
}
