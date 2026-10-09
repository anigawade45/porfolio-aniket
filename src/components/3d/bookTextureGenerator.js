import * as THREE from 'three';

/**
 * Procedurally generates high-resolution photorealistic textures for the 3D antique book cover:
 * - Front cover diffuse/color map with dark walnut grain, gold embossing, and aged distress.
 * - Bump map with depth for leather grain and embossed gold lettering.
 * - Roughness & metalness maps for realistic specular highlights on gold leaf.
 */
export function createCoverTextures() {
    const width = 1024;
    const height = 1440;

    // 1. Color Map (Diffuse)
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = width;
    colorCanvas.height = height;
    const ctx = colorCanvas.getContext('2d');

    // Base dark walnut leather gradient
    const bgGrad = ctx.createRadialGradient(
        width * 0.45, height * 0.35, width * 0.1,
        width * 0.5, height * 0.5, width * 0.8
    );
    bgGrad.addColorStop(0, '#4a2a16');
    bgGrad.addColorStop(0.5, '#2e180c');
    bgGrad.addColorStop(1, '#180c05');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle leather grain & mottled patina
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 18;
        data[i] = Math.min(255, Math.max(0, data[i] + noise));
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise * 0.8));
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise * 0.5));
    }
    ctx.putImageData(imgData, 0, 0);

    // Weathered border wear & edge vignette
    const edgeGrad = ctx.createLinearGradient(0, 0, width, height);
    edgeGrad.addColorStop(0, 'rgba(0,0,0,0.3)');
    edgeGrad.addColorStop(0.2, 'rgba(0,0,0,0)');
    edgeGrad.addColorStop(0.8, 'rgba(0,0,0,0)');
    edgeGrad.addColorStop(1, 'rgba(0,0,0,0.5)');
    ctx.fillStyle = edgeGrad;
    ctx.fillRect(0, 0, width, height);

    // Outer embossed border frame
    ctx.strokeStyle = '#d4b068';
    ctx.lineWidth = 5;
    ctx.strokeRect(36, 36, width - 72, height - 72);

    // Inner delicate gold rule
    ctx.strokeStyle = 'rgba(212, 176, 104, 0.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, width - 104, height - 104);

    // Brass corner ornaments
    const cornerSize = 50;
    const corners = [
        [36, 36, 1, 1],
        [width - 36, 36, -1, 1],
        [36, height - 36, 1, -1],
        [width - 36, height - 36, -1, -1]
    ];
    corners.forEach(([x, y, dx, dy]) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.strokeStyle = '#f3cf85';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, dy * cornerSize);
        ctx.lineTo(dx * cornerSize, 0);
        ctx.stroke();

        ctx.fillStyle = '#d4a84e';
        ctx.beginPath();
        ctx.arc(dx * 14, dy * 14, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });

    // Gold embossed typography
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Top subtitle
    ctx.fillStyle = '#f5d68e';
    ctx.font = '700 26px "Cinzel", Georgia, serif';
    ctx.letterSpacing = '8px';
    ctx.fillText('✦ PERSONAL ARCHIVE ✦', width / 2, 180);

    // Divider line
    const divGrad = ctx.createLinearGradient(width * 0.2, 0, width * 0.8, 0);
    divGrad.addColorStop(0, 'rgba(245, 214, 142, 0)');
    divGrad.addColorStop(0.5, 'rgba(245, 214, 142, 0.9)');
    divGrad.addColorStop(1, 'rgba(245, 214, 142, 0)');
    ctx.fillStyle = divGrad;
    ctx.fillRect(width * 0.2, 220, width * 0.6, 2.5);

    // Central Emblem Medallion
    const centerX = width / 2;
    const centerY = height * 0.46;
    const radius = 115;

    ctx.save();
    ctx.strokeStyle = '#f5d68e';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(245, 214, 142, 0.6)';
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius - 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Monogram AG
    ctx.fillStyle = '#ffe099';
    ctx.font = '900 96px "Cinzel Decorative", "Cinzel", Georgia, serif';
    ctx.shadowColor = 'rgba(0,0,0,0.9)';
    ctx.shadowBlur = 10;
    ctx.fillText('AG', centerX, centerY + 6);
    ctx.restore();

    // Main Title: ANIKET GAWADE
    ctx.save();
    ctx.fillStyle = '#ffeaad';
    ctx.font = '900 56px "Cinzel", Georgia, serif';
    ctx.shadowColor = 'rgba(0,0,0,0.95)';
    ctx.shadowBlur = 12;
    ctx.letterSpacing = '6px';
    ctx.fillText('ANIKET GAWADE', width / 2, height * 0.67);

    // Subtitle: DEVELOPER • PROBLEM SOLVER
    ctx.fillStyle = '#f5d68e';
    ctx.font = '700 24px "Cinzel", Georgia, serif';
    ctx.letterSpacing = '5px';
    ctx.shadowBlur = 6;
    ctx.fillText('DEVELOPER • PROBLEM SOLVER', width / 2, height * 0.73);

    // Latin Inscription
    ctx.fillStyle = 'rgba(245, 225, 180, 0.85)';
    ctx.font = 'italic 22px "EB Garamond", Georgia, serif';
    ctx.fillText('“Compilatio Operum & Architecturae Systematum”', width / 2, height * 0.81);

    // Colophon Date
    ctx.fillStyle = '#e2be73';
    ctx.font = '700 22px "Cinzel", Georgia, serif';
    ctx.letterSpacing = '6px';
    ctx.fillText('MMXXVI', width / 2, height * 0.88);
    ctx.restore();

    // 2. Bump Map (for realistic embossing depth)
    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = width;
    bumpCanvas.height = height;
    const bCtx = bumpCanvas.getContext('2d');

    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, width, height);

    // Fine grain on bump
    const bImg = bCtx.getImageData(0, 0, width, height);
    for (let i = 0; i < bImg.data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 20;
        bImg.data[i] = Math.min(255, Math.max(0, 128 + noise));
        bImg.data[i + 1] = bImg.data[i];
        bImg.data[i + 2] = bImg.data[i];
    }
    bCtx.putImageData(bImg, 0, 0);

    // Embossed gold elements raised in white
    bCtx.strokeStyle = '#ffffff';
    bCtx.lineWidth = 4;
    bCtx.strokeRect(40, 40, width - 80, height - 80);

    bCtx.fillStyle = '#ffffff';
    bCtx.font = '900 52px "Cinzel", Georgia, serif';
    bCtx.textAlign = 'center';
    bCtx.fillText('ANIKET GAWADE', width / 2, height * 0.67);
    bCtx.font = '900 88px "Cinzel", Georgia, serif';
    bCtx.fillText('AG', centerX, centerY + 6);

    // 3. Roughness Map (Leather is rough ~0.85, Gold is smooth & reflective ~0.25)
    const roughCanvas = document.createElement('canvas');
    roughCanvas.width = width;
    roughCanvas.height = height;
    const rCtx = roughCanvas.getContext('2d');
    rCtx.fillStyle = '#d0d0d0'; // Rough leather
    rCtx.fillRect(0, 0, width, height);

    // Draw smooth gold areas
    rCtx.fillStyle = '#404040'; // Smooth gold
    rCtx.font = '900 52px "Cinzel", Georgia, serif';
    rCtx.textAlign = 'center';
    rCtx.fillText('ANIKET GAWADE', width / 2, height * 0.67);
    rCtx.font = '900 88px "Cinzel", Georgia, serif';
    rCtx.fillText('AG', centerX, centerY + 6);

    // Create Three.js Textures
    const colorTexture = new THREE.CanvasTexture(colorCanvas);
    colorTexture.colorSpace = THREE.SRGBColorSpace;

    const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
    const roughTexture = new THREE.CanvasTexture(roughCanvas);

    return {
        colorTexture,
        bumpTexture,
        roughTexture
    };
}

/**
 * Creates layered paper edge texture for the 3D paper block.
 */
export function createPaperBlockTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base aged ivory/ochre
    ctx.fillStyle = '#eddcb5';
    ctx.fillRect(0, 0, 512, 512);

    // Layered fine horizontal sheet lines
    for (let y = 0; y < 512; y += 3) {
        const shade = Math.sin(y * 0.8) * 15 + (Math.random() - 0.5) * 12;
        const r = Math.floor(220 + shade);
        const g = Math.floor(200 + shade * 0.8);
        const b = Math.floor(165 + shade * 0.6);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(0, y, 512, 2.5);
    }

    // Edge aging vignette
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, 'rgba(80, 50, 20, 0.45)');
    grad.addColorStop(0.15, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(0.85, 'rgba(0, 0, 0, 0)');
    grad.addColorStop(1, 'rgba(80, 50, 20, 0.5)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(4, 1);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

/**
 * Creates dark aged wooden desk tabletop texture.
 */
export function createDeskWoodTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Dark walnut plank base
    ctx.fillStyle = '#1c120a';
    ctx.fillRect(0, 0, 512, 512);

    // Wood grain lines
    for (let x = 0; x < 512; x += 4) {
        const noise = (Math.random() - 0.5) * 8;
        const darkness = Math.sin(x * 0.05) * 10 + noise;
        ctx.fillStyle = `rgb(${26 + darkness}, ${16 + darkness * 0.7}, ${9 + darkness * 0.5})`;
        ctx.fillRect(x, 0, 3, 512);
    }

    // Vignette
    const rad = ctx.createRadialGradient(256, 256, 100, 256, 256, 350);
    rad.addColorStop(0, 'rgba(0,0,0,0)');
    rad.addColorStop(1, 'rgba(0,0,0,0.7)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 512, 512);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}
