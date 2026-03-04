// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.8.0 <0.9.0;

contract ImageStorage {

    mapping(address => string[]) public userImages;

    function uploadImage(string memory ipfsHash) public {
        userImages[msg.sender].push(ipfsHash);
    }

    function getImages(address user) public view returns (string[] memory) {
        return userImages[user];
    }
}
