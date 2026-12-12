export async function renderPng(image: HTMLImageElement, filter: string): Promise<Blob> {
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    const context = canvas.getContext('2d');
    if (!context) 
        throw new Error('Kunne ikke opprette canvas 2d.');
    if (filter !== 'none' && ('filter' in context)) 
        throw new Error('Nettleseren støtter ikke Canvas-filtre. Prøv Chrome eller Edge.');

    context.filter = filter;

    context.drawImage(image, 0, 0);

    return new Promise((resolve, reject) => {
        canvas.toBlob(blob => {
            if (blob) resolve(blob);
            reject(new Error('Kunne ikke generere PNG-bildet.'));
        }, 'image/png');
    })
}

export async function downloadBlob(blob: Blob, filename: string): Promise<void> {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url) , 1000);
}