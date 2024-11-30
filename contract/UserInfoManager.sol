// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract UserFileManager {
    struct FileInfo {
        string fileName; // 文件名称
        string cid;      // 文件的 CID
        uint256 uploadDate; // 
        string location;
    }

    mapping(address => FileInfo[]) private userFiles;

    // 添加文件信息
    function addFile(string memory _fileName, string memory _cid, string memory _location) public {
        require(bytes(_fileName).length > 0, "File name cannot be empty.");
        require(bytes(_cid).length > 0, "CID cannot be empty.");

        FileInfo memory newFile = FileInfo({
            fileName: _fileName,
            cid: _cid,
            uploadDate: block.timestamp,
            location: _location
        });

        userFiles[msg.sender].push(newFile);
    }

    // 获取用户的所有文件信息
function getUserFiles() public view returns (string[] memory names, uint256[] memory timestamps, string[] memory cids, string[] memory locations) {
    uint256 length = userFiles[msg.sender].length;
    names = new string[](length);
    timestamps = new uint256[](length);
    cids = new string[](length);
    locations = new string[](length);

    for (uint256 i = 0; i < length; i++) {
        FileInfo memory file = userFiles[msg.sender][i];
        names[i] = file.fileName;
        timestamps[i] = file.uploadDate;
        cids[i] = file.cid;
        locations[i] = file.location;
    }
}

    // 删除文件信息（按索引）
    function removeFile(uint256 index) public {
        require(index < userFiles[msg.sender].length, "Index out of bounds.");
        uint256 lastIndex = userFiles[msg.sender].length - 1;

        // 将最后一个文件覆盖到要删除的索引位置
        if (index != lastIndex) {
            userFiles[msg.sender][index] = userFiles[msg.sender][lastIndex];
        }

        // 删除最后一个文件
        userFiles[msg.sender].pop();
    }
}