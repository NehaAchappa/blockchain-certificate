// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract CertificateVerification {
    struct Certificate {
        string studentName;
        string course;
        string institution;
        string issueDate;
        bool isValid;
    }

    mapping(string => Certificate) public certificates;

    function issueCertificate(
        string memory certId,
        string memory name,
        string memory course,
        string memory institution,
        string memory date
    ) public {
        certificates[certId] = Certificate(name, course, institution, date, true);
    }

    function verifyCertificate(string memory certId)
        public
        view
        returns (string memory, string memory, string memory, string memory, bool)
    {
        Certificate memory cert = certificates[certId];

        return (
            cert.studentName,
            cert.course,
            cert.institution,
            cert.issueDate,
            cert.isValid
        );
    }
}