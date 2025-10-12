import { updateImageSources } from "../services/parser";
import { doesFileExist } from "../services/file-system";

jest.mock("../services/file-system", () => ({
  doesFileExist: jest.fn(),
}));

describe("updateImageSources", () => {
  it("should replace image src with online URL if local file does not exist", async () => {
    (doesFileExist as jest.Mock).mockResolvedValue(false);

    const htmlContent = '<img src="local/path/to/image.jpg" />';
    const localFilePath = "local/path/to/image.jpg";
    const onlineFileUrl = "https://example.com/image.jpg";

    const result = await updateImageSources(htmlContent, localFilePath, onlineFileUrl);

    expect(result).toBe('<img src="https://example.com/image.jpg" />');
  });

  it("should not replace image src if local file exists", async () => {
    (doesFileExist as jest.Mock).mockResolvedValue(true);

    const htmlContent = '<img src="local/path/to/image.jpg" />';
    const localFilePath = "local/path/to/image.jpg";
    const onlineFileUrl = "https://example.com/image.jpg";

    const result = await updateImageSources(htmlContent, localFilePath, onlineFileUrl);

    expect(result).toBe('<img src="local/path/to/image.jpg" />');
  });
});