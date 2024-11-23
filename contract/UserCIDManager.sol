// SPDX-License-Identifier: MIT 
pragma solidity ^0.8.0;

contract UserInformation {
    // Mapping to store CID for each user (address)
    mapping(address => string) public cidMapping;
    
    function addCID(string memory _cid) public {
        require(bytes(_cid).length > 0, "CID cannot be empty.");
        
        require(keccak256(abi.encodePacked(cidMapping[msg.sender])) == keccak256(abi.encodePacked("")), "User's CID is not unique.");
        cidMapping[msg.sender] = _cid; 
    }

    function updateCID(string memory _newCid) public {
       // Check if the new CID already exists
      require(bytes(_newCid).length > 0, "_New CId cannot be empty.");

         require(keccak256(abi.encodePacked(cidMapping[msg.sender])) != keccak256(abi.encodePacked(_newCid)),"User's existing cid is not unique.");
        
        cidMapping[msg.sender] = _newCid; 
    }

     function getCID() public view returns(string memory) {
       return cidMapping[msg.sender];
   }
    
  // Remove the CID from mapping
      function removeCID() public {
          require(keccak256(abi.encodePacked(cidMapping[msg.sender])) != keccak256(abi.encodePacked("")), "User's existing CId is not empty.");
        delete cidMapping [msg.sender]; 
    }   
}
