import React from "react";
import { Row, Col, Table, Button, Flex } from "antd";
import { EditOutlined, DeleteFilled } from "@ant-design/icons";

const List = ({ data, onAddClick, onEditClick, onDeleteClick }) => {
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
          <Button type="primary" icon={<EditOutlined />} />
          <Button type="primary" icon={<DeleteFilled />} onClick={() => onDeleteClick(row.id)} />
        </Flex>
      ),
    },
  ];
  return (
    <div>
      <br />
      <Row>
        <Col sm={24} align="right">
          <Button title="Add New" />
        </Col>
      </Row>
      <br />
      <br />
      <Table dataSource={data} columns={columns} pagination={false} size="middle" />
    </div>
  );
};

export default List;
