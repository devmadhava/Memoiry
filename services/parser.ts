import { doesFileExist } from "./file-system";

/**
 * Updates image sources to point to either the local file or the online URL.
 * 
 * @param htmlContent The HTML content from the rich text editor.
 * @param localFilePath The local file path for the image.
 * @param onlineFileUrl The online URL for the image.
 * 
 * @returns The updated HTML content with the correct image `src`.
 */
export async function updateImageSources(
    htmlContent: string,
    localFilePath: string,
    onlineFileUrl: string
): Promise<string> {
    const fileExistsLocally = await doesFileExist(localFilePath);
    
    // Replace img src with local file path if it exists, else with online URL
    if (!fileExistsLocally) {
      // Replace img src in HTML with the online file URL
      htmlContent = htmlContent.replace(
        /<img[^>]+src="([^"]+)"/g,
        (match, src) => {
          return match.replace(src, onlineFileUrl); // Update to online URL
        }
      );
    }
  
    return htmlContent;
}
  