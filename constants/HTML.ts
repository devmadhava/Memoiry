export const HTMLFontSyling: string = `
<style>
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap');
</style>
`;

export const StylinFontFamily: string = `
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap';
document.head.appendChild(link);
`;

export function createStyledHTML(
    editorContent: string,
    scale: number,
    lineHeight: number
): string {
    const htmlTemplate = `
    <html>
      <head>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap');
  
          * {
            font-size: ${scale}px; 
            line-height: ${lineHeight}px; 
            padding: 0; 
            font-family: "Montserrat", serif;
          }
  
          body {
            margin: 0;
            padding: 0;
          }
        </style>
      </head>
      <body>
      <p style="font-size:44px">lknkn</p>
        ${editorContent}
      </body>
        <script>
        // Send the WebView's content to React Native
        document.addEventListener("DOMContentLoaded", () => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap';
        document.head.appendChild(link);
          window.ReactNativeWebView.postMessage(document.body.innerHTML);
        });
      </script>
    </html>
    `;
    return htmlTemplate;
}
