import { doesFileExist } from "../services/file-system";
import * as FileSystem from "expo-file-system";

jest.mock("expo-file-system", () => ({
  getInfoAsync: jest.fn(),
}));

describe("doesFileExist", () => {
  it("should return true if the file exists", async () => {
    (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({ exists: true });

    const uri = "local/path/to/file.txt";
    const result = await doesFileExist(uri);

    expect(result).toBe(true);
  });

  it("should return false if the file does not exist", async () => {
    (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({ exists: false });

    const uri = "local/path/to/file.txt";
    const result = await doesFileExist(uri);

    expect(result).toBe(false);
  });
});