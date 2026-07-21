// src/pages/api/export.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

interface ExportRequest {
  destination: string;
  data: any;
  format: 'pdf' | 'docx' | 'txt' | 'json';
  outputs: string[];
  method: 'download' | 'email' | 'schedule';
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { destination, data, format, outputs, method }: ExportRequest = req.body;

    if (!destination || !data || !format || !outputs || outputs.length === 0) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    let content = '';
    let filename = `${destination.replace(/\s+/g, '_')}_content`;
    let contentType = 'text/plain';

    // Generate content based on selected outputs
    const selectedData: any = {};
    outputs.forEach(output => {
      selectedData[output] = data[output];
    });

    switch (format) {
      case 'txt':
        content = generateTxtContent(destination, selectedData, outputs);
        contentType = 'text/plain';
        filename += '.txt';
        break;

      case 'json':
        content = JSON.stringify({ destination, data: selectedData, generatedAt: new Date().toISOString() }, null, 2);
        contentType = 'application/json';
        filename += '.json';
        break;

      case 'pdf':
        const pdfBuffer = await generatePdf(destination, selectedData, outputs);
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}.pdf"`);
        return res.send(Buffer.from(pdfBuffer));

      case 'docx':
        const docxBuffer = await generateDocx(destination, selectedData, outputs);
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}.docx"`);
        return res.send(Buffer.from(docxBuffer));

      default:
        return res.status(400).json({ error: 'Invalid format' });
    }

    // For text-based formats
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(content);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: 'Failed to export content' });
  }
}

function generateTxtContent(destination: string, data: any, outputs: string[]): string {
  let content = `AI Travel Content Studio - Content Export\n`;
  content += `Destination: ${destination}\n`;
  content += `Generated: ${new Date().toLocaleString()}\n`;
  content += `=''=''=''=''=''=''=''=''=''=''=''=''=''=''=''=''=''=''=''=''=''=''=\n\n`;

  outputs.forEach(output => {
    content += `\n${output.toUpperCase()}\n`;
    content += '-'.repeat(50) + '\n';

    switch (output) {
      case 'thread':
        content += data.thread?.tweets?.map((tweet: string, i: number) => `Tweet ${i + 1}:\n${tweet}\n`).join('\n') || '';
        break;

      case 'reelScript':
        content += data.reelScript?.scenes?.map((scene: any) => `${scene.time}\n${scene.description}\n`).join('\n') || '';
        break;

      case 'storyboard':
        content += data.storyboard?.frames?.map((frame: any) => `${frame.time}\n${frame.description}\n`).join('\n') || '';
        break;

      case 'caption':
        content += `Instagram:\n${data.caption?.instagram || ''}\n\n`;
        content += `TikTok:\n${data.caption?.tiktok || ''}\n\n`;
        content += `YouTube:\n${data.caption?.youtube || ''}\n\n`;
        content += `LinkedIn:\n${data.caption?.linkedin || ''}\n`;
        break;

      case 'hashtag':
        content += `Instagram (${data.hashtag?.instagram?.length || 0}):\n`;
        content += (data.hashtag?.instagram || []).join(' ') + '\n\n';
        content += `TikTok (${data.hashtag?.tiktok?.length || 0}):\n`;
        content += (data.hashtag?.tiktok || []).join(' ') + '\n\n';
        content += `Twitter (${data.hashtag?.twitter?.length || 0}):\n`;
        content += (data.hashtag?.twitter || []).join(' ') + '\n';
        break;

      case 'voiceOver':
        content += `Script:\n${data.voiceOver?.script || ''}\n\n`;
        content += `Timing:\n`;
        Object.entries(data.voiceOver?.timing || {}).forEach(([key, time]: [string, any]) => {
          content += `  ${key}: ${time}\n`;
        });
        break;

      case 'imagePrompt':
        content += data.imagePrompt?.prompts?.map((prompt: string, i: number) => `Prompt ${i + 1}:\n${prompt}\n`).join('\n') || '';
        break;

      case 'videoPrompt':
        content += `Brief:\n${data.videoPrompt?.brief || ''}\n\n`;
        content += `Scene Breakdown:\n${data.videoPrompt?.sceneBreakdown || ''}\n\n`;
        content += `Visual Elements:\n`;
        (data.videoPrompt?.visualElements || []).forEach((element: string) => content += `  - ${element}\n`);
        content += `\nMusic:\n${data.videoPrompt?.musicRecommendations || ''}\n\n`;
        content += `Production Notes:\n${data.videoPrompt?.productionNotes || ''}\n`;
        break;
    }

    content += '\n\n';
  });

  return content;
}

async function generatePdf(destination: string, data: any, outputs: string[]): Promise<Buffer> {
  const doc = new jsPDF();
  let yPosition = 20;

  // Title
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(`AI Travel Content Studio`, 105, yPosition, { align: 'center' });
  yPosition += 10;

  doc.setFontSize(16);
  doc.text(`Content Export - ${destination}`, 105, yPosition, { align: 'center' });
  yPosition += 10;

  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 105, yPosition, { align: 'center' });
  yPosition += 20;

  outputs.forEach(output => {
    if (yPosition > 270) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(output.toUpperCase(), 20, yPosition);
    yPosition += 7;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');

    switch (output) {
      case 'thread':
        data.thread?.tweets?.forEach((tweet: string, i: number) => {
          if (yPosition > 270) {
            doc.addPage();
            yPosition = 20;
          }
          const lines = doc.splitTextToSize(`Tweet ${i + 1}: ${tweet}`, 170);
          doc.text(lines, 20, yPosition);
          yPosition += lines.length * 5 + 3;
        });
        break;

      case 'reelScript':
        data.reelScript?.scenes?.forEach((scene: any) => {
          if (yPosition > 270) {
            doc.addPage();
            yPosition = 20;
          }
          doc.setFont('helvetica', 'bold');
          doc.text(scene.time, 20, yPosition);
          doc.setFont('helvetica', 'normal');
          const lines = doc.splitTextToSize(scene.description, 170);
          doc.text(lines, 20, yPosition + 5);
          yPosition += lines.length * 5 + 10;
        });
        break;

      case 'caption':
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 20;
        }
        doc.text('Instagram:', 20, yPosition);
        const igLines = doc.splitTextToSize(data.caption?.instagram || '', 170);
        doc.text(igLines, 20, yPosition + 5);
        yPosition += igLines.length * 5 + 10;
        break;

      case 'hashtag':
        const hashtags = data.hashtag?.instagram?.join(' ') || '';
        const hashtagLines = doc.splitTextToSize(hashtags, 170);
        doc.text(hashtagLines, 20, yPosition);
        yPosition += hashtagLines.length * 5 + 10;
        break;

      case 'voiceOver':
        const voLines = doc.splitTextToSize(data.voiceOver?.script || '', 170);
        doc.text(voLines, 20, yPosition);
        yPosition += voLines.length * 5 + 10;
        break;

      case 'imagePrompt':
        data.imagePrompt?.prompts?.forEach((prompt: string, i: number) => {
          if (yPosition > 260) {
            doc.addPage();
            yPosition = 20;
          }
          const promptLines = doc.splitTextToSize(`Prompt ${i + 1}: ${prompt}`, 170);
          doc.text(promptLines, 20, yPosition);
          yPosition += promptLines.length * 5 + 5;
        });
        break;

      case 'videoPrompt':
        const briefLines = doc.splitTextToSize(data.videoPrompt?.brief || '', 170);
        doc.text(briefLines, 20, yPosition);
        yPosition += briefLines.length * 5 + 10;
        break;

      default:
        break;
    }

    yPosition += 10;
  });

  return Buffer.from(doc.output('arraybuffer'));
}

async function generateDocx(destination: string, data: any, outputs: string[]): Promise<Buffer> {
  const sections: any[] = [];

  // Title
  sections.push(
    new Paragraph({
      text: `AI Travel Content Studio - Content Export`,
      heading: HeadingLevel.TITLE,
    })
  );

  sections.push(
    new Paragraph({
      text: `Destination: ${destination}`,
      heading: HeadingLevel.HEADING_1,
    })
  );

  sections.push(
    new Paragraph({
      text: `Generated: ${new Date().toLocaleString()}`,
      heading: HeadingLevel.HEADING_2,
    })
  );

  outputs.forEach(output => {
    sections.push(
      new Paragraph({
        text: output.toUpperCase(),
        heading: HeadingLevel.HEADING_1,
      })
    );

    switch (output) {
      case 'thread':
        data.thread?.tweets?.forEach((tweet: string, i: number) => {
          sections.push(new Paragraph({ text: `Tweet ${i + 1}:`, heading: HeadingLevel.HEADING_2 }));
          sections.push(new Paragraph({ text: tweet }));
        });
        break;

      case 'reelScript':
        data.reelScript?.scenes?.forEach((scene: any) => {
          sections.push(
            new Paragraph({
              children: [
                new TextRun({ text: scene.time, bold: true }),
                new TextRun(` - ${scene.description}`),
              ],
            })
          );
        });
        break;

      case 'caption':
        sections.push(new Paragraph({ text: 'Instagram:', heading: HeadingLevel.HEADING_2 }));
        sections.push(new Paragraph(data.caption?.instagram || ''));
        sections.push(new Paragraph({ text: 'TikTok:', heading: HeadingLevel.HEADING_2 }));
        sections.push(new Paragraph(data.caption?.tiktok || ''));
        sections.push(new Paragraph({ text: 'YouTube:', heading: HeadingLevel.HEADING_2 }));
        sections.push(new Paragraph({ text: data.caption?.youtube || '' }));
        sections.push(new Paragraph({ text: 'LinkedIn:', heading: HeadingLevel.HEADING_2 }));
        sections.push(new Paragraph({ text: data.caption?.linkedin || '' }));
        break;

      case 'hashtag':
        sections.push(new Paragraph({ text: 'Instagram Hashtags:' }));
        sections.push(new Paragraph({ text: data.hashtag?.instagram?.join(' ') || '' }));
        sections.push(new Paragraph({ text: 'TikTok Hashtags:' }));
        sections.push(new Paragraph({ text: data.hashtag?.tiktok?.join(' ') || '' }));
        sections.push(new Paragraph({ text: 'Twitter Hashtags:' }));
        sections.push(new Paragraph({ text: data.hashtag?.twitter?.join(' ') || '' }));
        break;

      case 'voiceOver':
        sections.push(new Paragraph({ text: 'Voice Over Script:' }));
        sections.push(new Paragraph({ text: data.voiceOver?.script || '' }));
        break;

      case 'imagePrompt':
        data.imagePrompt?.prompts?.forEach((prompt: string, i: number) => {
          sections.push(
            new Paragraph({
              text: `Prompt ${i + 1}:`,
              heading: HeadingLevel.HEADING_2,
            })
          );
          sections.push(new Paragraph({ text: prompt }));
        });
        break;

      case 'videoPrompt':
        sections.push(new Paragraph({ text: 'Project Brief:' }));
        sections.push(new Paragraph({ text: data.videoPrompt?.brief || '' }));
        sections.push(new Paragraph({ text: 'Scene Breakdown:' }));
        sections.push(new Paragraph({ text: data.videoPrompt?.sceneBreakdown || '' }));
        break;

      default:
        break;
    }

    sections.push(new Paragraph({ text: '' }));
  });

  const doc = new Document({
    sections: [{ properties: {}, children: sections }],
  });

  const buffer = await Packer.toBuffer(doc);
  return Buffer.from(buffer);
}