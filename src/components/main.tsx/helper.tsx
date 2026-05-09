export const edgeMidpoint = (
    a: [number, number],
    b: [number, number]
): [number, number] => {
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
};

export const edgeDist = (a: [number, number], b: [number, number]): string => {
    return (Math.sqrt((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2) / 10).toFixed(2);
};

const isInside = (point: [number, number], polygon: [number, number][]) => {
    const x = point[0],
        y = point[1];
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i][0],
            yi = polygon[i][1];
        const xj = polygon[j][0],
            yj = polygon[j][1];

        const intersect =
            yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
        if (intersect) inside = !inside;
    }
    return inside;
};

export const getDegree = (
    p1: [number, number],
    p2: [number, number],
    points: [number, number][]
): number => {
    const dy = p2[1] - p1[1];
    const dx = p2[0] - p1[0];

    const radians = Math.atan2(dy, dx);
    let degrees = radians * (180 / Math.PI);

    const testPoint: [number, number] = [
        p1[0] + Math.cos(radians),
        p1[1] + Math.sin(radians),
    ];

    if (!isInside(testPoint, points)) {
        degrees += 180;
    }

    return degrees;
};

export const getLabelPosition = (
    p1: [number, number],
    p2: [number, number],
    points: [number, number][],
    offset = 20
): { top: number; left: number } => {
    const midX = (p1[0] + p2[0]) / 2;
    const midY = (p1[1] + p2[1]) / 2;

    const angle = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);

    const perpAngle = angle - Math.PI / 2;

    let labelX = midX + offset * Math.cos(perpAngle);
    let labelY = midY + offset * Math.sin(perpAngle);

    if (isInside([labelX, labelY], points)) {
        labelX = midX - offset * Math.cos(perpAngle);
        labelY = midY - offset * Math.sin(perpAngle);
    }

    return { top: labelY, left: labelX };
};
