import React, { useState } from "react";
import { Row, Col, Table, Button, Flex } from "antd";
import { EditOutlined, DeleteFilled } from "@ant-design/icons";

import ButtonComponent from "components/shared/button";
import { useNavigate } from "react-router-dom";
import Modal from "components/Model";

const CollegeList = ({ data, onAddClick, onEditClick, onDeleteClick }) => {
  const [isModalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
  };
  const handleEdit=(id)=>{
    navigate(`/app/edit/${id}`)

  }

  const handleCloseModal = () => {
    setModalOpen(false);
  };
 const navigate=useNavigate()
  const addhandleclick=()=>{
    navigate('/app/create')
  }
  const columns = [
    {
      title: "Id",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "City",
      dataIndex: "city",
      key: "city",
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "Action",
      dataIndex: "",
      key: "action",
      render: (cell, row) => (
        <Flex gap="small" wrap="wrap">
          <Button type="primary" icon={<EditOutlined onClick={()=>handleEdit(row.id)} />} />
          <Button type="primary" icon={<DeleteFilled />} onClick={() => onDeleteClick(row.id)} />
        </Flex>
      ),
    },
  ];
 
  return (
    <div>
      <br />
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} onAddClick={onAddClick} />

      <Row>
        <Col sm={24} align="right">
          <ButtonComponent title="Add New"  onClick={addhandleclick}/>
          {/* <ButtonComponent title="Add New"  onClick={handleOpenModal}/> */}

          
          
        </Col>
      </Row>
      <br />
      <br />
      <Table dataSource={data} columns={columns} pagination={false} size="middle" />
    </div>
  );
};

export default CollegeList;
