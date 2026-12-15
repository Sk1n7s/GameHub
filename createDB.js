var MongoClient=require('mongodb').MongoClient;
var data=require('./data').data;
var client=new MongoClient('mongodb://127.0.0.1:27017');
async function main(){await client.connect();var collection=client.db('gamehub').collection('games');for(var game of data){await collection.updateOne({nick:game.nick},{$set:game},{upsert:true});}console.log('Игры добавлены');}
main().catch(function(err){console.error(err);process.exitCode=1;}).finally(function(){return client.close();});
