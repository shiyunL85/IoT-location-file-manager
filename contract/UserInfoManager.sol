// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract UserFileManager {
    struct FileInfo {
        string fileName;
        string cid;
        uint256 uploadDate;
        string location;
        uint256 id;
    }

    mapping(address => FileInfo[]) private userFiles;
    mapping(address => uint256) private lastFileId;
    // A position of zero means the ID is absent.
    mapping(address => mapping(uint256 => uint256)) private positions;

    function addFile(string calldata fileName, string calldata cid, string calldata location) external {
        require(bytes(fileName).length > 0, "File name cannot be empty.");
        require(bytes(cid).length > 0, "CID cannot be empty.");

        uint256 id = ++lastFileId[msg.sender];
        userFiles[msg.sender].push(FileInfo(fileName, cid, block.timestamp, location, id));
        positions[msg.sender][id] = userFiles[msg.sender].length;
    }

    function getUserFilesWithIds() external view returns (FileInfo[] memory) {
        return userFiles[msg.sender];
    }

    // Keep the original read interface available to existing clients.
    function getUserFiles() external view returns (
        string[] memory names,
        uint256[] memory timestamps,
        string[] memory cids,
        string[] memory locations
    ) {
        FileInfo[] storage files = userFiles[msg.sender];
        uint256 length = files.length;
        names = new string[](length);
        timestamps = new uint256[](length);
        cids = new string[](length);
        locations = new string[](length);

        for (uint256 i = 0; i < length; i++) {
            FileInfo storage file = files[i];
            names[i] = file.fileName;
            timestamps[i] = file.uploadDate;
            cids[i] = file.cid;
            locations[i] = file.location;
        }
    }

    // Keep the original write interface available to existing clients.
    function removeFile(uint256 index) external {
        require(index < userFiles[msg.sender].length, "Index out of bounds.");
        _removeFile(index);
    }

    function removeFileById(uint256 id) external {
        uint256 position = positions[msg.sender][id];
        require(position != 0, "File not found.");
        _removeFile(position - 1);
    }

    function _removeFile(uint256 index) private {
        FileInfo[] storage files = userFiles[msg.sender];
        uint256 id = files[index].id;
        uint256 lastIndex = files.length - 1;

        if (index != lastIndex) {
            files[index] = files[lastIndex];
            positions[msg.sender][files[index].id] = index + 1;
        }

        files.pop();
        delete positions[msg.sender][id];
    }
}
